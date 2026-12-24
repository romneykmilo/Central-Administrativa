'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ServiceTicketsFilter } from '@/components/modules/ServiceTicketsFilter';
import {
  Users,
  Wrench,
  PhoneCall,
  Plane,
  CreditCard,
  Send,
  Clock,
  CheckCircle,
  AlertTriangle,
  Building,
  DollarSign,
  Coffee,
  Shield,
  Sparkles,
  Car,
  Smartphone,
  Globe,
  Bus,
  Hotel,
} from 'lucide-react';

interface Props {
  initialType: 'atendimento' | 'manutencao' | 'telefonia' | 'viagens' | 'pagamentos';
}

export const OperationsAndFacilitiesModule: React.FC<Props> = ({ initialType }) => {
  const { tickets, openNewTicketWithPrefill, serviceSlaPolicies, setSelectedTicketId } = useApp();

  const activeModule = initialType;
  const serviceTabs = initialType === 'manutencao'
    ? [{ id: 'Climatização e Ar-Condicionado', label: 'Manutenção Predial', icon: Wrench }]
    : initialType === 'viagens'
      ? [
          { id: 'Passagens Aéreas', label: 'Passagens Aéreas', icon: Plane },
          { id: 'Reserva de Hotel / Hospedagem', label: 'Hospedagem', icon: Hotel },
          { id: 'Locação de Veículo para Viagem', label: 'Locação de Veículo para Viagem', icon: Car },
          { id: 'Seguro Viagem', label: 'Seguro Viagem', icon: Shield },
          { id: 'Adiantamento de Diárias', label: 'Adiantamento de Viagem', icon: CreditCard },
          { id: 'Passagens Rodoviárias', label: 'Passagens Rodoviárias', icon: Bus },
        ]
      : initialType === 'telefonia'
        ? [
            { id: '__geral', label: 'Telefonia', icon: PhoneCall },
            { id: 'Solicitação de Linha Nova', label: 'Solicitação de Linha Nova', icon: Smartphone },
            { id: 'Substituição de Aparelho Smartphone', label: 'Substituição de Aparelho Smartphone', icon: Smartphone },
            { id: 'Roaming Internacional', label: 'Roaming Internacional', icon: Globe },
            { id: 'Chip Corporativo', label: 'Chip Corporativo', icon: CreditCard },
            { id: 'Ramal / PABX', label: 'Ramal / PABX', icon: PhoneCall },
          ]
        : [];
  const [activeService, setActiveService] = useState(
    serviceTabs[0]?.id || (initialType === 'manutencao' ? 'Climatização e Ar-Condicionado' : '')
  );

  const moduleMeta: Record<
    string,
    { title: string; subtitle: string; category: string; defaultService: string; icon: any }
  > = {
    atendimento: {
      title: 'Atendimento, Limpeza, Copa & Portaria',
      subtitle: 'Controle de facilities, serviços de copeiragem, portaria e segurança predial',
      category: 'atendimento',
      defaultService: 'Limpeza & Higienização',
      icon: Users,
    },
    manutencao: {
      title: 'Manutenção Predial',
      subtitle: 'Solicitações de manutenção e conservação predial.',
      category: 'manutencao',
      defaultService: 'Climatização e Ar-Condicionado',
      icon: Wrench,
    },
    telefonia: {
      title: 'Telefonia Móvel, Fixa & Conectividade',
      subtitle: 'Gestão de chips corporativos, aparelhos smartphones e ramais PABX',
      category: 'telefonia',
      defaultService: 'Telefonia Móvel / Chip',
      icon: PhoneCall,
    },
    viagens: {
      title: 'Viagens Corporativas & Hospedagem',
      subtitle: 'Emissão de passagens aéreas, reservas de hotéis, seguros e translados',
      category: 'viagens',
      defaultService: 'Passagens & Hospedagem',
      icon: Plane,
    },
    pagamentos: {
      title: 'Pagamentos Comuns, Contas & Concessionárias',
      subtitle: 'Controle de vencimentos de energia, água, condomínio, IPTU e taxas administrativas',
      category: 'pagamentos',
      defaultService: 'Pagamento de Concessionária / Taxa',
      icon: CreditCard,
    },
  };

  const current = moduleMeta[activeModule] || moduleMeta.atendimento;
  const Icon = current.icon;

  const relevantTickets = tickets.filter((t) =>
    t.category === activeModule &&
    (activeModule === 'manutencao' || activeService === '__geral' || t.serviceName === activeService)
  );
  const selectedService = activeService === '__geral' ? current.defaultService : activeService;
  const serviceLabel = serviceTabs.find(tab => tab.id === activeService)?.label || selectedService;
  const maintenanceSla = serviceSlaPolicies.find(policy => policy.serviceName === selectedService && policy.active);
  const maintenanceSlaLabel = maintenanceSla ? `Prazo de atendimento: ${maintenanceSla.businessDays} ${maintenanceSla.businessDays === 1 ? 'dia útil' : 'dias úteis'}.` : 'Prazo de atendimento conforme cadastro do serviço.';
  const travelGuidance: Record<string, { title: string; description: string; information: string[] }> = {
    'Passagens Aéreas': {
      title: 'Solicitar passagem aérea',
      description: 'Utilize este serviço para solicitar a emissão de passagens aéreas a trabalho, conforme autorização e política de viagens da instituição.',
      information: ['Nome completo do passageiro conforme documento de identificação', 'Trecho de ida e volta, com origem e destino', 'Datas e horários desejados, incluindo alternativas quando houver', 'Motivo da viagem, compromisso e centro de custo', 'Preferências ou restrições relevantes e observações'],
    },
    'Reserva de Hotel / Hospedagem': {
      title: 'Solicitar hospedagem',
      description: 'Utilize este serviço para solicitar reserva de hospedagem vinculada a uma viagem a trabalho, observando as orientações e os critérios institucionais.',
      information: ['Nome completo do hóspede e quantidade de pessoas', 'Cidade e região desejada para hospedagem', 'Data de entrada e data de saída', 'Quantidade e configuração dos quartos, quando aplicável', 'Motivo da viagem, compromisso, centro de custo e necessidades específicas'],
    },
    'Locação de Veículo para Viagem': {
      title: 'Solicitar locação de veículo para viagem',
      description: 'Utilize este serviço para solicitar veículo destinado ao deslocamento durante viagem a trabalho.',
      information: ['Nome do responsável pela utilização e dos condutores, se houver', 'Local de retirada e devolução do veículo', 'Datas e horários de retirada e devolução', 'Destino e finalidade do deslocamento', 'Categoria ou necessidade específica do veículo e centro de custo'],
    },
    'Seguro Viagem': {
      title: 'Solicitar seguro viagem',
      description: 'Utilize este serviço para solicitar cobertura de seguro para deslocamentos institucionais, nacionais ou internacionais.',
      information: ['Nome completo dos viajantes e dados necessários à contratação', 'Destino e abrangência da viagem', 'Datas de início e término da viagem', 'Finalidade da viagem e centro de custo', 'Necessidades especiais de cobertura ou observações relevantes'],
    },
    'Adiantamento de Diárias': {
      title: 'Solicitar adiantamento de viagem',
      description: 'Utilize este serviço para solicitar recursos destinados às despesas elegíveis de viagem, conforme as regras e aprovações institucionais.',
      information: ['Nome do colaborador e dados funcionais necessários', 'Período da viagem, com datas de saída e retorno', 'Destino e finalidade/compromisso institucional', 'Quantidade de diárias e memória de cálculo, se disponível', 'Centro de custo e demais informações exigidas pelo procedimento interno'],
    },
    'Passagens Rodoviárias': {
      title: 'Solicitar passagem rodoviária',
      description: 'Utilize este serviço para solicitar emissão de passagens rodoviárias para deslocamentos a trabalho.',
      information: ['Nome completo do passageiro conforme documento de identificação', 'Cidade de origem e destino', 'Datas e horários desejados para ida e retorno', 'Motivo da viagem, compromisso e centro de custo', 'Preferências de horário, necessidades de acessibilidade e observações'],
    },
  };
  const travelSla = serviceSlaPolicies.find(policy => policy.serviceName === selectedService && policy.active);
  const travelSlaLabel = travelSla ? `Prazo de atendimento: ${travelSla.businessDays} ${travelSla.businessDays === 1 ? 'dia útil' : 'dias úteis'}.` : 'Prazo de atendimento conforme cadastro do serviço.';

  return (
    <div className="space-y-6">
      {/* Cabeçalho e ação principal do serviço */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Icon className="w-4 h-4" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">{current.title}</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">{current.subtitle}</p>
        </div>
        <button onClick={() => openNewTicketWithPrefill({ category: current.category as any, serviceName: selectedService })} className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700">
          <Send className="h-4 w-4" /> Nova solicitação
        </button>
      </div>

      {/* Abas específicas do módulo */}
      {serviceTabs.length > 0 && (
        <div className="flex items-center gap-2 border-b border-slate-200 pb-1 text-xs font-semibold overflow-x-auto">
          {serviceTabs.map((tab) => {
            const isSel = activeService === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveService(tab.id);
                  if (tab.id !== '__geral') {
                    // A solicitação será aberta já vinculada ao serviço selecionado.
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-2 border-b-2 font-medium transition-colors whitespace-nowrap ${
                  isSel
                    ? 'border-blue-600 text-blue-600 font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.icon && <tab.icon className="h-4 w-4" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Custom Cards for Specific Modules */}
      {activeModule === 'telefonia' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">Linhas Corporativas</span>
            <div className="text-xl font-bold font-mono text-slate-900 mt-1">142 Ativas</div>
            <span className="text-[11px] text-slate-400">Plano corporativo Vivo Ilimitado</span>
          </div>
          <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">Aparelhos em Campo</span>
            <div className="text-xl font-bold font-mono text-blue-600 mt-1">128 Celulares</div>
            <span className="text-[11px] text-slate-400">Samsung Galaxy A55 e S23</span>
          </div>
          <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">Chips em Estoque TI</span>
            <div className="text-xl font-bold font-mono text-emerald-600 mt-1">18 Disponíveis</div>
            <span className="text-[11px] text-slate-400">Prontos para ativação de novos colaboradores</span>
          </div>
        </div>
      )}

      {activeModule === 'pagamentos' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">Contas Previstas no Mês</span>
            <div className="text-xl font-bold font-mono text-slate-900 mt-1">R$ 142.850,00</div>
            <span className="text-[11px] text-slate-400">Energia, água, taxas e condomínio</span>
          </div>
          <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">Liquidadas / Pagas</span>
            <div className="text-xl font-bold font-mono text-emerald-600 mt-1">R$ 98.400,00</div>
            <span className="text-[11px] text-slate-400">Comprovantes anexados</span>
          </div>
          <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <span className="text-[11px] font-semibold text-slate-500 uppercase">Vencendo nos Próximos 5 Dias</span>
            <div className="text-xl font-bold font-mono text-amber-600 mt-1">3 Boletos</div>
            <span className="text-[11px] text-slate-400">Sem pendências atrasadas</span>
          </div>
        </div>
      )}

      {activeModule === 'manutencao' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-start gap-3">
            <Wrench className="mt-0.5 h-5 w-5 text-blue-600" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Solicitar manutenção predial</h2>
              <p className="mt-1 text-xs leading-5 text-slate-600">Utilize este serviço para comunicar falhas, solicitar reparos ou intervenções preventivas nas instalações, equipamentos e mobiliário da instituição.</p>
            </div>
          </div>
          <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
            <p className="font-semibold text-slate-700">Informações necessárias</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Tipo de manutenção ou problema identificado</li>
              <li>Local, sala ou ambiente onde será realizado o serviço</li>
              <li>Descrição da falha e impacto no funcionamento</li>
              <li>Fotos ou outros detalhes que ajudem a identificar a demanda</li>
              <li>Disponibilidade de acesso e observações para execução</li>
            </ul>
          </div>
          <div className="mt-4 text-[11px] text-slate-500">{maintenanceSlaLabel}</div>
        </div>
      )}

      {activeModule === 'viagens' && travelGuidance[selectedService] && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-start gap-3">
            <Plane className="mt-0.5 h-5 w-5 text-blue-600" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900">{travelGuidance[selectedService].title}</h2>
              <p className="mt-1 text-xs leading-5 text-slate-600">{travelGuidance[selectedService].description}</p>
            </div>
          </div>
          <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
            <p className="font-semibold text-slate-700">Informações necessárias</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {travelGuidance[selectedService].information.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="mt-4 text-[11px] text-slate-500">{travelSlaLabel}</div>
        </div>
      )}

      <ServiceTicketsFilter tickets={relevantTickets} onSelectTicket={setSelectedTicketId} title={`Chamados de ${serviceLabel}`} />
    </div>
  );
};
