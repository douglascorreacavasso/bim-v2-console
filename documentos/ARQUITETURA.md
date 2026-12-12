# BIM / JARVIS — arquitetura e auditoria inicial
Autor: Douglas Corrêa Cavasso. Branch de desenvolvimento; a versão principal foi preservada.

## Estrutura
- src/: console visual React/TanStack; páginas e componentes existentes.
- scripts/bat/: scripts legados e integração Open WebUI.
- scripts/windows/: entrada para o novo runtime.
- runtime/: núcleo Python local e testes.
- documentos/: documentação e registros de desenvolvimento.
- ~/.bim-jarvis/: SQLite privado, fora do repositório.
- ~/BIM-workspace/: pasta de trabalho padrão; alterável explicitamente.

## Capacidade verificada por leitura de código
O console original contém Orion e Echo, sete especialistas, páginas de GPU, telemetria, pipeline, e launcher. Os gráficos são sintéticos; o log de pipeline é estático. Os botões de envio de prompt não tinham conexão comprovada ao executor. Os BATs de agentes abrem Open WebUI, não comprovam carregamento de system prompt. O launcher embutia versões diferentes dos BATs canônicos. Não há evidência de execução real de todos os agentes nem de instaladores nativos.

## Primeira evolução
O runtime novo acessa apenas o Ollama em 127.0.0.1, seleciona modelos locais instalados, guarda histórico integral por sessão em SQLite, recupera trechos recentes e relevantes, registra ferramentas, permite cadastrar agentes e agenda local, e mantém fila persistente de tarefas recorrentes. Os modelos continuam com contexto finito; a memória persistente é separada da janela de inferência. A recuperação lexical é limitada e não garante recuperar todo detalhe. Não há envio automático à nuvem pelo runtime.

Ferramentas iniciais: listar e ler arquivos UTF-8, criar arquivo novo/pasta e copiar arquivos pequenos na pasta autorizada. Alterações precisam de confirmação interativa. Jobs recorrentes negam alterações. Sem shell arbitrário, exclusão, sobrescrita, acesso ao navegador, mouse/teclado ou integração com agenda externa. A agenda local não envia notificações por si só. O worker precisa ficar em execução; cancelamento impede novas ocorrências, não interrompe a atual. Execuções interrompidas abruptamente ficam marcadas como running para inspeção manual. Não execute o runtime como administrador; evite pastas compartilhadas com processos não confiáveis. A proteção de caminhos não é uma sandbox de SO.

## Evolução prevista
1. Integração do console com motor local e telemetria real; interface desktop nativa.
2. Roteamento entre agentes, planejamento, revisão, contexto por projeto, busca semântica e compactação.
3. Edição com diff, backups, restauração e aprovação; execução isolada de builds/testes, integrações e automação de aplicativos.
4. Agenda com notificações, voz e fila com pausa/retomada; controle de consumo, cotas e modelos por hardware.
5. Instaladores nativos assinados quando viável, modo aula, testes de integração e releases por plataforma.

## Homologação
Testes unitários adicionados em runtime/test_bim.py. Rodar: cd runtime e python -m unittest -v. Requer validação real com Ollama, Podman, GPU e Windows antes de homologação. Não confundir simulação visual, revisão estática ou mocks com teste real do computador.
