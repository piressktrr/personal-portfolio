## 16/12/26
Primeiras configurações foram feitas, na verdade em alguns dias anteriores eu ja configurei o Claude Code para me ajudar
no projeto e defini o escopo da aplicação.
Hoje eu realizei a configuração da VM na azure utilizando Ubuntu Server LTS Gen2 + B2s_ATVs tamanho de 2 núcleos com 1GB de RAM
na VM para aguentar o front e o back do portfólio.

O uso da Azure se deve ao fato do meu possuimento do Azure for Students e da estabilidade e uso da Azure no mercado,
além de claro, saber configurar um IaaS na mão é algo que posteriormente terei que fazer com frequência e é bom já começar
logo cedo.

Vou entrar na VM por chaves SSH com ed25519 (melhores que RSA) e a região estã localizada no México Central, por razão de ser uma das unicas regiões
que me disponibilizavam um tamanho pequeno para começar o protótipo.

Também fixei o ip público como privado e liberei só as portas 22, 80 e 443. Login exclusivo por chave ssh




$PS:$ posteriormente terei que trocar para um tamanho com mais RAM por causa do grafana, loki e alloy.



