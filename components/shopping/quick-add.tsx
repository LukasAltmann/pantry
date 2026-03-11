'use client';

import { useState, useTransition } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { addShoppingItem } from '@/app/actions/shopping';
import { UNITS } from '@/lib/constants';

interface QuickAddProps {
  onItemAdded: () => void;
  locale: string;
}

export default function QuickAdd({ onItemAdded, locale }: QuickAddProps) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('Stk');
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const formData = new FormData();
    formData.append('nameDe', name);
    formData.append('nameEn', name);
    formData.append('quantity', quantity || '1');
    formData.append('unit', unit);

    startTransition(async () => {
      try {
        await addShoppingItem(formData);
        setName('');
        setQuantity('');
        setUnit('Stk');
        onItemAdded();
      } catch (error) {
        console.error('Failed to add item', error);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <div className="flex items-center gap-2">
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={locale === 'de' ? 'Artikel hinzufügen...' : 'Add item...'}
          disabled={isPending}
          className="h-14 pl-5 rounded-2xl bg-zinc-900/50 border-white/10 text-lg text-white placeholder:text-zinc-500 focus-visible:ring-blue-500/50 focus-visible:border-blue-500/50 shadow-lg shadow-black/5 transition-all flex-1"
        />
        <Input
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="1"
          type="number"
          step="any"
          min="0"
          disabled={isPending}
          className="h-14 w-20 text-center rounded-2xl bg-zinc-900/50 border-white/10 text-lg text-white placeholder:text-zinc-600 focus-visible:ring-blue-500/50 focus-visible:border-blue-500/50 shadow-lg shadow-black/5"
        />
        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          disabled={isPending}
          className="h-14 px-3 rounded-2xl bg-zinc-900/50 border border-white/10 text-sm text-white shadow-lg shadow-black/5 focus:ring-blue-500/50 focus:border-blue-500/50"
        >
          {UNITS.map((u) => (
            <option key={u.value} value={u.value}>
              {locale === 'de' ? u.labelDe : u.labelEn}
            </option>
          ))}
        </select>
        <Button
          type="submit"
          size="sm"
          disabled={!name.trim() || isPending}
          className={`h-14 w-14 rounded-2xl transition-all flex-shrink-0 ${name.trim() ? 'bg-blue-500 hover:bg-blue-400 text-white' : 'bg-zinc-900/50 border border-white/10 text-zinc-600'}`}
        >
          {isPending ? <Loader2 className="animate-spin" size={20} /> : <Plus size={24} />}
        </Button>
      </div>
    </form>
  );
}
