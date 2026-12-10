export const stages=['Aguardando','Em execução','Qualidade','Pronto','Entregue'];
export const modules={
 ordens:{title:'Pátio & ordens',fields:[['placa','Placa'],['cliente','Cliente'],['veiculo','Veículo'],['servico','Serviço'],['responsavel','Responsável'],['box','Box'],['valor','Valor','number'],['previsao','Previsão','datetime-local'],['vistoria','Vistoria / avarias'],['fotoAntes','URL foto antes'],['fotoDepois','URL foto depois'],['status','Etapa',stages]]},
 agenda:{title:'Agenda inteligente',fields:[['cliente','Cliente'],['placa','Placa'],['servico','Serviço'],['horario','Horário','datetime-local'],['status','Situação',['Solicitado','Confirmado','Cancelado','Atendido']]]},
 clientes:{title:'CRM & clientes',fields:[['nome','Nome'],['telefone','Telefone'],['email','E-mail','email'],['aniversario','Aniversário','date']]},
 veiculos:{title:'Veículos',fields:[['placa','Placa'],['modelo','Modelo'],['cliente','Cliente'],['porte','Porte',['P','M','G','GG']]]},
 servicos:{title:'Catálogo & preços',fields:[['nome','Serviço'],['preco','Preço','number'],['custo','Custo estimado','number'],['duracao','Minutos','number']]},
 financeiro:{title:'Financeiro',fields:[['descricao','Descrição'],['tipo','Tipo',['Receita','Despesa']],['categoria','Categoria'],['valor','Valor','number'],['data','Vencimento','date'],['status','Situação',['Pendente','Liquidado']],['forma','Pagamento',['PIX','Cartão','Dinheiro','Outro']]]},
 estoque:{title:'Estoque & compras',fields:[['nome','Produto'],['quantidade','Quantidade','number'],['minimo','Estoque mínimo','number'],['custo','Custo unitário','number'],['fornecedor','Fornecedor']]},
 equipe:{title:'Equipe & comissões',fields:[['nome','Nome'],['funcao','Função'],['comissao','Comissão %','number'],['escala','Escala']]},
 fidelidade:{title:'MAAF Club',fields:[['cliente','Cliente'],['pontos','Pontos','number'],['beneficio','Benefício'],['status','Situação',['Ativo','Resgatado']]]},
 portal:{title:'Solicitações & avaliações',fields:[['cliente','Cliente'],['tipo','Tipo',['Agendamento','Avaliação','Solicitação']],['mensagem','Mensagem'],['status','Situação',['Aberto','Resolvido']]]},
 empresas:{title:'Central MAAF',fields:[['nome','Empresa'],['plano','Plano',['Start','Pro','Premium']],['status','Licença',['Ativa','Suspensa']],['mensalidade','Mensalidade','number']]},
 ajustes:{title:'Administração',fields:[['nome','Parâmetro'],['valor','Valor']]}
};
