import { AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { SummaryData } from '@/pages/Index';

interface SummaryCardsProps {
  summary: SummaryData;
  fileName?: string;
}

export function SummaryCards({ summary, fileName }: SummaryCardsProps) {
  const cards = [
    {
      title: 'Total des incidents',
      value: summary.total_incidents,
      icon: Info,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Critique',
      value: summary.critical_count,
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Élevé',
      value: summary.high_count,
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Moyen',
      value: summary.medium_count,
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Faible',
      value: summary.low_count,
      icon: Info,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">
        Résumé de l'analyse{fileName ? ` de ${fileName}` : ''}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-md ${card.bgColor}`}>
                <card.icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
