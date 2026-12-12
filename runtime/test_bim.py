import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch
import bim

class RuntimeTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory()
        self.root=Path(self.tmp.name)/"work"
        self.root.mkdir()
        self.db=bim.connect(Path(self.tmp.name)/"data")
    def tearDown(self):
        self.db.close()
        self.tmp.cleanup()
    def test_path_escape(self):
        for path in ("../outside", str(self.root.parent/"outside")):
            with self.assertRaises(ValueError):
                bim.workspace_path(self.root.resolve(),path)
    def test_write_requires_approval_and_never_overwrites(self):
        args={"path":"a.txt","content":"hello"}
        self.assertEqual(bim.file_tool(self.root,"write_text",args,lambda *_:False),{"status":"denied"})
        self.assertFalse((self.root/"a.txt").exists())
        bim.file_tool(self.root,"write_text",args,lambda *_:True)
        with self.assertRaises(FileExistsError):
            bim.file_tool(self.root,"write_text",args,lambda *_:True)
        self.assertEqual((self.root/"a.txt").read_text(),"hello")
    def test_history_is_persistent_and_session_scoped(self):
        bim.remember(self.db,"one","user","alpha record")
        for i in range(25):
            bim.remember(self.db,"one","assistant",f"reply {i}")
        bim.remember(self.db,"two","user","private record")
        self.assertIn("alpha record",bim.history(self.db,"one","alpha"))
        self.assertNotIn("private record",bim.history(self.db,"one","private"))
    def test_chat_with_mock_model(self):
        self.db.execute("INSERT INTO agents VALUES ('echo','local','test')")
        self.db.commit()
        replies=[{"models":[{"name":"local"}]},
                 {"message":{"role":"assistant","content":"answer"}}]
        with patch.object(bim,"local_api",side_effect=replies):
            self.assertEqual(bim.chat(self.db,self.root,"echo","chat","question",lambda *_:False),"answer")
        self.assertEqual(self.db.execute("SELECT count(*) FROM messages").fetchone()[0],2)
    def test_scheduled_run_never_grants_writes(self):
        self.db.execute("INSERT INTO agents VALUES ('echo','local','test')")
        self.db.execute("INSERT INTO jobs(agent,prompt,next_run,interval_seconds,remaining) VALUES ('echo','test',0,10,1)")
        self.db.commit()
        def fake_chat(db, root, agent, session, prompt, approve):
            self.assertFalse(approve("write_text",{}))
            return "done"
        with patch.object(bim,"chat",side_effect=fake_chat):
            self.assertTrue(bim.worker_once(self.db,self.root))
            self.assertFalse(bim.worker_once(self.db,self.root))
        self.assertEqual(self.db.execute("SELECT status FROM runs").fetchone()[0],"ok")
        self.assertEqual(self.db.execute("SELECT status FROM jobs").fetchone()[0],"finished")

if __name__=="__main__":
    unittest.main()
