'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { addShoppingItem } from '@/app/actions/shopping';
import { UNITS } from '@/lib/constants';

interface ShoppingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locale: string;
}

export default function ShoppingDialog({ open, onOpenChange, locale }: ShoppingDialogProps) {
  const handleSubmit = async (formData: FormData) => {
    await addShoppingItem(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] bg-zinc-900 border-white/10 text-white">
        <DialogHeader>
          <DialogTitle className="text-white">Artikel hinzufügen</DialogTitle>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nameDe" className="text-zinc-400">Name</Label>
            <Input
              id="nameDe"
              name="nameDe"
              required
              placeholder="z.B. Milch"
              className="bg-zinc-950 border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-white/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-zinc-400">{locale === 'de' ? 'Menge' : 'Quantity'}</Label>
              <Input
                id="quantity"
                name="quantity"
                type="number"
                step="any"
                min="0"
                defaultValue="1"
                className="bg-zinc-950 border-white/10 text-white placeholder:text-zinc-600 focus-visible:ring-white/20"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit" className="text-zinc-400">{locale === 'de' ? 'Einheit' : 'Unit'}</Label>
              <select
                id="unit"
                name="unit"
                defaultValue="Stk"
                className="w-full h-10 px-3 rounded-md bg-zinc-950 border border-white/10 text-white text-sm focus:ring-white/20"
              >
                {UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {locale === 'de' ? u.labelDe : u.labelEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 bg-white text-black hover:bg-zinc-200">
              {locale === 'de' ? 'Hinzufügen' : 'Add'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-white/10 text-white hover:bg-white/10 hover:text-white"
            >
              {locale === 'de' ? 'Abbrechen' : 'Cancel'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
