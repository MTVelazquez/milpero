import { Check, Minus } from 'lucide-react';
import { plans, compareRows } from '@/data/pricing';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

const planNames = plans.map((p) => ({ id: p.id, name: p.name }));

function CellValue({ value }: { value: string }) {
  if (value === '—') return <Minus className="h-4 w-4 text-muted-foreground mx-auto" />;
  return (
    <div className="flex items-center justify-center gap-1.5">
      {value.startsWith('✓') && <Check className="h-4 w-4 text-primary shrink-0" />}
      <span className="text-sm font-sans">{value.startsWith('✓') ? value.slice(1).trim() : value}</span>
    </div>
  );
}

export function CompareTable() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl text-center mb-12">Comparación de planes</h2>
        </AnimatedSection>

        {/* Desktop */}
        <div className="hidden lg:block overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-48">Característica</TableHead>
                {planNames.map((p) => (
                  <TableHead key={p.id} className="text-center">{p.name}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {compareRows.map((row) => (
                <TableRow key={row.label}>
                  <TableCell className="font-medium font-sans">{row.label}</TableCell>
                  {row.values.map((v, i) => (
                    <TableCell key={i} className="text-center">
                      <CellValue value={v} />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Mobile: Tabs */}
        <div className="lg:hidden">
          <Tabs defaultValue="community" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              {planNames.map((p) => (
                <TabsTrigger key={p.id} value={p.id} className="text-xs">
                  {p.name}
                </TabsTrigger>
              ))}
            </TabsList>
            {planNames.map((p, pi) => (
              <TabsContent key={p.id} value={p.id}>
                <div className="space-y-3">
                  {compareRows.map((row) => (
                    <div key={row.label} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                      <span className="font-medium text-sm font-sans">{row.label}</span>
                      <CellValue value={row.values[pi]} />
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
