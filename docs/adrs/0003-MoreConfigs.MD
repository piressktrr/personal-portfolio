18/12/26

Adicionado o Unnatendend Upgrades (na verdade ja estava antes) porém melhor configurado e rodando de madrugada para fazer atualizações na VM. Não derruba os containeres (restart unless stopped)

Adicionado o Docker na VM, atualizei o APT, coloquei a chave GPG do repositório do docker as fontes do APT, conferi cache e o instalei.

Adicionado o docker-compose plugin, configurado o .yml com postgres e nginx, um html de teste e só o nginx liberando as rotas. Criei a edge para o nginx <-> app e a internal para o db, para não ter saida com a internet.

Nginx só publica 80 e 443 porque o docker cria regras proprias no iptables passando por cima do UFW

Json de stdout de escrita do container configurado + acess log do nginx no stdout, permitindo ler com docker compose logs nginx


Daemon do docker configurado na VM com rotação de logs e live-restore para containeres ficarem rodando quando o docker reniciar em uma atualização

Criação de um SWAP de 2gb na vm como disco temporário.

/api/ do nginx repassa para o app, o resto serve os arquivos do vite com`try_files $uri $uri/ /index.html`
