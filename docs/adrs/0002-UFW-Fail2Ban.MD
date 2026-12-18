# 17/12/26
Fiz as configurações do firewall do UFW que vem no Ubuntu e passei as 3 portas IPV6 que são autorizadas a acessar a VM, para caso o NSG falhar ou algo trocar a forma com que a entrada da VM é realizada hoje (por chave privada/publica com SSH). Toda saida é allow, toda entrada é deny.

Também configurei o root para não ser acessível por chave mais e para impedir de atacantes deixarem rastros nas portas dos fundos caso conseguirem salvar uma chave SSH diretamente de mim dentro dos diretórios do Ubuntu. Criei arquivos de configuração no sshd para não permitir esse login por root no /etc/ssh/sshd_confi.d/01-hardening.conf, com a numeração superior a todos para bater na primeira regra antes das outras (que nem as regras configuradas pela própria azure no SSHD).


E por fim configurei o Fail2Ban para capturar e proteger a VM de ataques de força bruta (mesmo que o login seja por SSH), para adicionar uma camada de proteção a mais e ter uma maior confiabilidade no servidor. Além de bloquear bots e servir de ajuda para os jails do NGinx

-- Nao da para logar sem ser por SSH, senha está desabilitada


