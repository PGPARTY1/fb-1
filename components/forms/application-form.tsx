'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { postJson } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .transform((val) => val || undefined)
  .refine(
    (val) => !val || /^https?:\/\//i.test(val),
    'Add https:// to your link'
  );

const applicationSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  role: z.string().min(2, 'Role is required'),
  portfolioUrl: optionalUrl,
  resumeUrlOrKey: optionalUrl,
  message: z.string().min(20, 'Tell us a bit more (20+ characters)'),
});

type ApplicationValues = z.infer<typeof applicationSchema>;

export function ApplicationForm({ defaultRole }: { defaultRole?: string }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const isSubmitting = status === 'submitting';

  const form = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      name: '',
      email: '',
      role: defaultRole || '',
      portfolioUrl: '',
      resumeUrlOrKey: '',
      message: '',
    },
  });

  const onSubmit = async (values: ApplicationValues) => {
    setStatus('submitting');
    setError(null);
    try {
      await postJson('/api/applications', values);
      setStatus('success');
      form.reset({ ...values, name: '', email: '', message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div className="glass border-white/10 p-6" id="apply">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6"
          aria-busy={isSubmitting}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Role</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Gameplay Programmer">Gameplay Programmer</SelectItem>
                    <SelectItem value="Technical Artist">Technical Artist</SelectItem>
                    <SelectItem value="3D Environment Artist">3D Environment Artist</SelectItem>
                    <SelectItem value="Producer">Producer</SelectItem>
                    <SelectItem value="Generalist Engineer">Generalist Engineer</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="portfolioUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Portfolio / GitHub / ArtStation</FormLabel>
                  <FormControl>
                    <Input placeholder="https://..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="resumeUrlOrKey"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>CV / Resume link</FormLabel>
                  <FormControl>
                    <Input placeholder="Drive/Dropbox link" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Short message</FormLabel>
                <FormControl>
                  <Textarea
                    rows={5}
                    placeholder="Tell us about your experience and what you want to build at Pookie Studios."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {error && (
            <p className="text-sm font-medium text-destructive">{error}</p>
          )}
          {status === 'success' && (
            <p className="text-sm font-medium text-emerald-400">
              Application received. We&apos;ll reach out from help@pookiestudios.in.
            </p>
          )}

          {isSubmitting && (
            <div className="grid gap-2">
              <Skeleton className="h-2.5 w-1/2 bg-white/10" />
              <Skeleton className="h-2.5 w-3/4 bg-white/10" />
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="smooth-hover">
            {isSubmitting ? 'Submitting...' : 'Send application'}
          </Button>
        </form>
      </Form>
    </div>
  );
}

