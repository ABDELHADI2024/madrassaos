'use client';

import * as React from 'react';
import { schoolBrandingSchema } from '@sms-pro/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/components/app-provider';

export default function BrandingSettingsPage() {
  const { branding, setBranding } = useApp();
  const [form, setForm] = React.useState(branding);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schoolBrandingSchema.safeParse(form);
    if (!parsed.success) {
      setFeedback('Couleurs hexadécimales (#RRGGBB) et noms officiels valides requis.');
      return;
    }
    setBranding({ ...branding, ...parsed.data, logoUrl: parsed.data.logoUrl ?? null, bannerUrl: parsed.data.bannerUrl ?? null });
    setFeedback('Identité visuelle appliquée en direct sur votre établissement.');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Personnalisation &amp; Identité Établissement (GOV-EST-01)</h1>
        <p className="text-sm text-slate-500">
          Chaque école conserve son logo, ses couleurs, ses noms officiels/commerciaux et ses coordonnées sans dupliquer l&apos;application.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Charte graphique de l&apos;établissement</CardTitle>
          <CardDescription>Appliquée dynamiquement sur le Web et l&apos;application mobile Expo</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-xs font-medium">Nom officiel</label>
                <Input
                  value={form.officialName}
                  onChange={(e) => setForm({ ...form, officialName: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium">Nom commercial</label>
                <Input
                  value={form.commercialName}
                  onChange={(e) => setForm({ ...form, commercialName: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1">
                <label className="text-xs font-medium">Couleur principale</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={form.primaryColor}
                    onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                    className="h-9 w-12 cursor-pointer rounded border border-slate-200"
                  />
                  <Input
                    value={form.primaryColor}
                    onChange={(e) => setForm({ ...form, primaryColor: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium">Couleur secondaire</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={form.secondaryColor}
                    onChange={(e) => setForm({ ...form, secondaryColor: e.target.value })}
                    className="h-9 w-12 cursor-pointer rounded border border-slate-200"
                  />
                  <Input
                    value={form.secondaryColor}
                    onChange={(e) => setForm({ ...form, secondaryColor: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium">Couleur accent</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={form.accentColor}
                    onChange={(e) => setForm({ ...form, accentColor: e.target.value })}
                    className="h-9 w-12 cursor-pointer rounded border border-slate-200"
                  />
                  <Input
                    value={form.accentColor}
                    onChange={(e) => setForm({ ...form, accentColor: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {feedback && (
              <p className="rounded-lg bg-emerald-50 p-2.5 text-xs font-medium text-emerald-800">{feedback}</p>
            )}

            <Button type="submit">Appliquer le branding</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}



