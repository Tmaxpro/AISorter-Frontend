import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { IncidentData } from '@/pages/Index';

interface IncidentTableProps {
  incidents: IncidentData[];
  criticite: string;
}

export function IncidentTable({ incidents, criticite }: IncidentTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<'created_time' | 'hostname' | 'criticality_score' | 'composite_score' | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const filteredAndSortedIncidents = useMemo(() => {
    let filtered = incidents.filter(incident => {
      // Recherche dans toutes les colonnes, y compris details, scores, network
      const details = (incident as any).details || {};
      const scores = (incident as any).scores || {};
      const network = details.network || {};
      // Concatène toutes les valeurs stringifiables de l'incident
      const allValues = [
        ...Object.values(incident),
        ...Object.values(details),
        ...Object.values(scores),
        ...Object.values(network)
      ].map(v => v?.toString().toLowerCase() ?? '');
      return allValues.some(val => val.includes(searchTerm.toLowerCase()));
    });

    if (sortField) {
      filtered.sort((a, b) => {
        let aValue: any;
        let bValue: any;
        if (sortField === 'criticality_score') {
          aValue = ((a as any).scores?.criticality_score ?? 0);
          bValue = ((b as any).scores?.criticality_score ?? 0);
        } else if (sortField === 'composite_score') {
          aValue = (a as any).composite_score ?? 0;
          bValue = (b as any).composite_score ?? 0;
        } else if (sortField === 'created_time') {
          aValue = new Date(((a as any).details?.created_time || (a as any).created_time) ?? 0).getTime();
          bValue = new Date(((b as any).details?.created_time || (b as any).created_time) ?? 0).getTime();
        } else {
          aValue = (a as any)[sortField];
          bValue = (b as any)[sortField];
        }
        if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return filtered;
  }, [incidents, searchTerm, sortField, sortDirection]);

  const handleSort = (field: keyof IncidentData | 'criticality_score' | 'composite_score') => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field as any);
      setSortDirection('asc');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Input
          placeholder="Rechercher dans les incidents..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <span className="text-sm text-muted-foreground">
          {filteredAndSortedIncidents.length} résultat{filteredAndSortedIncidents.length > 1 ? 's' : ''}
        </span>
      </div>

      <div className={`border rounded-md ${filteredAndSortedIncidents.length > 11 ? 'overflow-x-auto max-h-[600px] overflow-y-auto' : ''}`}
        style={filteredAndSortedIncidents.length > 11 ? { minWidth: 900 } : {}}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="cursor-pointer" onClick={() => handleSort('created_time')}>
                Date de création {sortField === 'created_time' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
              <TableHead>Hostname</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>IoC Type</TableHead>
              <TableHead>IoC Value</TableHead>
              <TableHead>Feed name</TableHead>
              <TableHead>OS</TableHead>
              <TableHead>IP distante</TableHead>
              <TableHead>Direction</TableHead>
              <TableHead>Port</TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort('composite_score')}>
                Criticité {sortField === 'composite_score' && (sortDirection === 'asc' ? '↑' : '↓')}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedIncidents.map((incident, index) => {
              // Support du format backend (details, scores, ...)
              const details = (incident as any).details || {};
              const scores = (incident as any).scores || {};
              const network = details.network || {};
              return (
                <TableRow key={(incident as any).id || index}>
                  <TableCell>{formatDate(details.created_time || (incident as any).created_time)}</TableCell>
                  <TableCell>{details.hostname || (incident as any).hostname}</TableCell>
                  <TableCell>{details.description || (incident as any).description}</TableCell>
                  <TableCell>{details.ioc_type || (incident as any).ioc_type}</TableCell>
                  <TableCell>{details.ioc_value || (incident as any).ioc_value}</TableCell>
                  <TableCell>{details.feed_name || (incident as any).feed_name}</TableCell>
                  <TableCell>{details.os_type || (incident as any).os_type}</TableCell>
                  <TableCell>{network.remote_ip || ''}</TableCell>
                  <TableCell>{network.direction || ''}</TableCell>
                  <TableCell>{network.remote_port || ''}</TableCell>
                  <TableCell>
                    {typeof (incident as any).composite_score === 'number'
                      ? ((incident as any).composite_score * 10).toFixed(1)
                      : ''}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
