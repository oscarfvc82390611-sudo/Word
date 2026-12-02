import { WordSimState } from '../types';

interface SimulatedWordTableProps {
  doc: WordSimState;
  compact?: boolean;
}

interface QuoteRow {
  item: string;
  desc: string;
  qty: number;
  unitPrice: number;
}

interface InventoryRow {
  code: string;
  name: string;
  category: string;
  stock: number;
  unitCost: number;
}

const QUOTE_BASE_ROWS: QuoteRow[] = [
  { item: '01', desc: 'Portátil Corporativo 15" Core i7 16GB', qty: 4, unitPrice: 3250000 },
  { item: '02', desc: 'Monitor LED 24" Full HD Antirreflejo', qty: 4, unitPrice: 680000 },
  { item: '03', desc: 'Licencia Microsoft 365 Empresa Anual', qty: 6, unitPrice: 390000 },
  { item: '04', desc: 'Instalación, migración y capacitación', qty: 1, unitPrice: 950000 },
  { item: '05', desc: 'Impresora Multifuncional Láser Red', qty: 2, unitPrice: 1450000 },
];

const INVENTORY_BASE_ROWS: InventoryRow[] = [
  { code: 'INV-104', name: 'Resma Papel Carta 75g', category: 'Papelería', stock: 85, unitCost: 18500 },
  { code: 'INV-201', name: 'Archivador AZ Oficio', category: 'Archivo', stock: 42, unitCost: 14200 },
  { code: 'INV-088', name: 'Tóner Negro Alta Capacidad', category: 'Insumos TI', stock: 16, unitCost: 245000 },
  { code: 'INV-315', name: 'Silla Ergonómica Malla', category: 'Mobiliario', stock: 12, unitCost: 480000 },
  { code: 'INV-119', name: 'Caja Bolígrafos Azul x12', category: 'Papelería', stock: 64, unitCost: 12800 },
  { code: 'INV-402', name: 'Disco Externo SSD 1TB', category: 'Insumos TI', stock: 9, unitCost: 360000 },
];

function formatMoney(value: number): string {
  return '$' + value.toLocaleString('es-CO');
}

export function SimulatedWordTable({ doc, compact = false }: SimulatedWordTableProps) {
  const kind = doc.tableKind ?? 'cronograma';
  const style = doc.tableStyle ?? 'corporativo';
  const banded = doc.tableBandedRows ?? true;
  const mergedHeader = doc.tableMergedHeader ?? false;
  const rightAlign = doc.tableRightAlignNumbers ?? false;
  const showTotals = doc.tableShowTotals ?? false;
  const repeatHeader = doc.tableRepeatHeader ?? false;
  const extraRows = doc.tableExtraRows ?? 0;
  const sorted = doc.tableSorted ?? 'none';

  const headerBg =
    style === 'corporativo'
      ? 'bg-[#185ABD] text-white'
      : style === 'elegante'
      ? 'bg-slate-800 text-white'
      : 'bg-slate-100 text-slate-900';

  const bannerBg =
    style === 'corporativo'
      ? 'bg-[#103F91] text-white'
      : style === 'elegante'
      ? 'bg-slate-900 text-white'
      : 'bg-slate-200 text-slate-900';

  const bandedClass = (idx: number) => {
    if (!banded || idx % 2 === 0) return 'bg-white';
    return style === 'corporativo' ? 'bg-[#EFF6FF]/70' : 'bg-slate-50';
  };

  const cellPad = compact ? 'px-2 py-1' : 'px-2.5 py-1.5';
  const textSz = compact ? 'text-[10px]' : 'text-[11px]';
  const numAlignClass = rightAlign ? 'text-right font-mono tabular-nums' : 'text-left font-mono tabular-nums';

  // Page 2 continuation simulation when tableRepeatHeader is tested
  const isPage2 = !compact && doc.currentPagePreview === 2;

  if (kind === 'cotizacion') {
    const visibleCount = Math.min(QUOTE_BASE_ROWS.length, 3 + extraRows);
    let rows = QUOTE_BASE_ROWS.slice(0, visibleCount);
    if (sorted === 'alpha') {
      rows = [...rows].sort((a, b) => a.desc.localeCompare(b.desc));
    } else if (sorted === 'value') {
      rows = [...rows].sort((a, b) => b.qty * b.unitPrice - a.qty * a.unitPrice);
    }

    const subtotal = rows.reduce((sum, r) => sum + r.qty * r.unitPrice, 0);
    const iva = Math.round(subtotal * 0.19);
    const grandTotal = subtotal + iva;

    return (
      <div className="pt-2 space-y-1">
        {isPage2 && (
          <div className="text-[10px] font-mono text-[#185ABD] mb-1">
            {repeatHeader
              ? 'Continuación en Página 2 — "Repetir filas de título" activo (encabezados visibles):'
              : 'Continuación en Página 2 — Sin "Repetir filas de título" (encabezados ocultos):'}
          </div>
        )}
        <table className={`w-full border-collapse ${textSz} text-left`}>
          {(!isPage2 || repeatHeader) && (
            <thead>
              {mergedHeader && (
                <tr className={bannerBg}>
                  <th
                    colSpan={5}
                    className={`border border-slate-300 ${cellPad} text-center font-bold tracking-wide`}
                  >
                    DETALLE DE COTIZACIÓN COMERCIAL (Celdas combinadas)
                  </th>
                </tr>
              )}
              <tr className={headerBg}>
                <th className={`border border-slate-300 ${cellPad} w-10`}>Ítem</th>
                <th className={`border border-slate-300 ${cellPad}`}>Descripción del Producto / Servicio</th>
                <th className={`border border-slate-300 ${cellPad} ${rightAlign ? 'text-right' : 'text-left'}`}>
                  Cant.
                </th>
                <th className={`border border-slate-300 ${cellPad} ${rightAlign ? 'text-right' : 'text-left'}`}>
                  Valor Unit.
                </th>
                <th className={`border border-slate-300 ${cellPad} ${rightAlign ? 'text-right' : 'text-left'}`}>
                  Subtotal
                </th>
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.item} className={bandedClass(i)}>
                <td className={`border border-slate-300 ${cellPad} font-mono text-slate-600`}>
                  {r.item}
                </td>
                <td className={`border border-slate-300 ${cellPad} text-slate-800`}>{r.desc}</td>
                <td className={`border border-slate-300 ${cellPad} ${numAlignClass}`}>{r.qty}</td>
                <td className={`border border-slate-300 ${cellPad} ${numAlignClass}`}>
                  {formatMoney(r.unitPrice)}
                </td>
                <td className={`border border-slate-300 ${cellPad} ${numAlignClass} font-semibold`}>
                  {formatMoney(r.qty * r.unitPrice)}
                </td>
              </tr>
            ))}

            {showTotals && (
              <>
                <tr className="bg-slate-50 font-semibold">
                  <td
                    colSpan={4}
                    className={`border border-slate-300 ${cellPad} text-right text-slate-700`}
                  >
                    Subtotal <span className="font-mono text-[10px] text-[#185ABD]">=SUM(ABOVE)</span>
                  </td>
                  <td className={`border border-slate-300 ${cellPad} ${numAlignClass} text-slate-900`}>
                    {formatMoney(subtotal)}
                  </td>
                </tr>
                <tr className="bg-slate-50">
                  <td
                    colSpan={4}
                    className={`border border-slate-300 ${cellPad} text-right text-slate-600`}
                  >
                    IVA (19%)
                  </td>
                  <td className={`border border-slate-300 ${cellPad} ${numAlignClass} text-slate-700`}>
                    {formatMoney(iva)}
                  </td>
                </tr>
                <tr className="bg-[#EFF6FF] font-bold">
                  <td
                    colSpan={4}
                    className={`border border-slate-400 border-b-2 ${cellPad} text-right text-[#103F91]`}
                  >
                    TOTAL COTIZACIÓN
                  </td>
                  <td
                    className={`border border-slate-400 border-b-2 ${cellPad} ${numAlignClass} text-[#103F91]`}
                  >
                    {formatMoney(grandTotal)}
                  </td>
                </tr>
              </>
            )}
          </tbody>
        </table>
      </div>
    );
  }

  if (kind === 'inventario') {
    const visibleCount = Math.min(INVENTORY_BASE_ROWS.length, 4 + extraRows);
    let rows = INVENTORY_BASE_ROWS.slice(0, visibleCount);
    if (sorted === 'alpha') {
      rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sorted === 'value') {
      rows = [...rows].sort((a, b) => b.stock * b.unitCost - a.stock * a.unitCost);
    }

    const totalUnits = rows.reduce((sum, r) => sum + r.stock, 0);
    const totalValue = rows.reduce((sum, r) => sum + r.stock * r.unitCost, 0);

    return (
      <div className="pt-2 space-y-1">
        {isPage2 && (
          <div className="text-[10px] font-mono text-[#185ABD] mb-1">
            {repeatHeader
              ? 'Continuación del Inventario en Página 2 — "Repetir filas de título" activo:'
              : 'Continuación del Inventario en Página 2 — Encabezados NO repetidos (activa "Repetir filas de título"):'}
          </div>
        )}
        <table className={`w-full border-collapse ${textSz} text-left`}>
          {(!isPage2 || repeatHeader) && (
            <thead>
              {mergedHeader && (
                <tr className={bannerBg}>
                  <th
                    colSpan={6}
                    className={`border border-slate-300 ${cellPad} text-center font-bold tracking-wide`}
                  >
                    CONTROL DE INVENTARIO GENERAL · BODEGA PRINCIPAL
                  </th>
                </tr>
              )}
              <tr className={headerBg}>
                <th className={`border border-slate-300 ${cellPad}`}>Código</th>
                <th className={`border border-slate-300 ${cellPad}`}>Artículo</th>
                <th className={`border border-slate-300 ${cellPad}`}>Categoría</th>
                <th className={`border border-slate-300 ${cellPad} ${rightAlign ? 'text-right' : 'text-left'}`}>
                  Stock
                </th>
                <th className={`border border-slate-300 ${cellPad} ${rightAlign ? 'text-right' : 'text-left'}`}>
                  Costo Unit.
                </th>
                <th className={`border border-slate-300 ${cellPad} ${rightAlign ? 'text-right' : 'text-left'}`}>
                  Valor Total
                </th>
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.code} className={bandedClass(i)}>
                <td className={`border border-slate-300 ${cellPad} font-mono text-slate-600`}>
                  {r.code}
                </td>
                <td className={`border border-slate-300 ${cellPad} text-slate-800 font-medium`}>
                  {r.name}
                </td>
                <td className={`border border-slate-300 ${cellPad} text-slate-600`}>{r.category}</td>
                <td className={`border border-slate-300 ${cellPad} ${numAlignClass}`}>{r.stock}</td>
                <td className={`border border-slate-300 ${cellPad} ${numAlignClass}`}>
                  {formatMoney(r.unitCost)}
                </td>
                <td className={`border border-slate-300 ${cellPad} ${numAlignClass} font-semibold`}>
                  {formatMoney(r.stock * r.unitCost)}
                </td>
              </tr>
            ))}

            {showTotals && (
              <tr className="bg-[#EFF6FF] font-bold">
                <td
                  colSpan={3}
                  className={`border border-slate-400 border-b-2 ${cellPad} text-right text-[#103F91]`}
                >
                  TOTAL INVENTARIO{' '}
                  <span className="font-mono text-[10px]">=SUM(ABOVE)</span>
                </td>
                <td
                  className={`border border-slate-400 border-b-2 ${cellPad} ${numAlignClass} text-[#103F91]`}
                >
                  {totalUnits}
                </td>
                <td className={`border border-slate-400 border-b-2 ${cellPad} text-right text-slate-500`}>
                  —
                </td>
                <td
                  className={`border border-slate-400 border-b-2 ${cellPad} ${numAlignClass} text-[#103F91]`}
                >
                  {formatMoney(totalValue)}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }

  // Default: Cronograma
  return (
    <div className="pt-2">
      <table className={`w-full border-collapse ${textSz} text-left`}>
        {(!isPage2 || repeatHeader) && (
          <thead>
            {mergedHeader && (
              <tr className={bannerBg}>
                <th colSpan={3} className={`border border-slate-300 ${cellPad} text-center font-bold`}>
                  CRONOGRAMA DE ENTREGABLES
                </th>
              </tr>
            )}
            <tr className={headerBg}>
              <th className={`border border-slate-300 ${cellPad}`}>Entregable</th>
              <th className={`border border-slate-300 ${cellPad}`}>Área</th>
              <th className={`border border-slate-300 ${cellPad}`}>Fecha</th>
            </tr>
          </thead>
        )}
        <tbody>
          <tr className={bandedClass(0)}>
            <td className={`border border-slate-300 ${cellPad}`}>Radicación de facturas</td>
            <td className={`border border-slate-300 ${cellPad}`}>Compras</td>
            <td className={`border border-slate-300 ${cellPad} font-mono`}>25/11/2026</td>
          </tr>
          <tr className={bandedClass(1)}>
            <td className={`border border-slate-300 ${cellPad}`}>Consolidado mensual PDF</td>
            <td className={`border border-slate-300 ${cellPad}`}>Contabilidad</td>
            <td className={`border border-slate-300 ${cellPad} font-mono`}>29/11/2026</td>
          </tr>
          {extraRows > 0 && (
            <tr className={bandedClass(2)}>
              <td className={`border border-slate-300 ${cellPad}`}>Auditoría de cierre</td>
              <td className={`border border-slate-300 ${cellPad}`}>Gerencia</td>
              <td className={`border border-slate-300 ${cellPad} font-mono`}>02/12/2026</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
