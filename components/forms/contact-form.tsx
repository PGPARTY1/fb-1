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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { postJson } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  reason: z.enum(['Publisher', 'Press', 'Career', 'General']),
  message: z.string().min(10, 'Message should be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm({ presetReason }: { presetReason?: string }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const isSubmitting = status === 'submitting';

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      reason: (presetReason as ContactFormValues['reason']) || 'General',
      message: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus('submitting');
    setError(null);
    try {
      await postJson('/api/contact', values);
      setStatus('success');
      form.reset({ ...values, name: '', email: '', message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message.');
      setStatus('error');
    }
  };

  return (
    <div className="glass border-white/10 p-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" aria-busy={isSubmitting}>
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
                    <Input placeholder="you@email.com" type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="reason"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Reason</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a reason" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Publisher">Publisher / Partnership</SelectItem>
                    <SelectItem value="Press">Press / Media</SelectItem>
                    <SelectItem value="Career">Career inquiry</SelectItem>
                    <SelectItem value="General">General / Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Message</FormLabel>
                <FormControl>
                  <Textarea
                    rows={5}
                    placeholder="Tell us how we can help..."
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
              Message received. We&apos;ll reply from help@pookiestudios.in.
            </p>
          )}
          {isSubmitting && (
            <div className="grid gap-2">
              <Skeleton className="h-2.5 w-1/3 bg-white/10" />
              <Skeleton className="h-2.5 w-2/3 bg-white/10" />
            </div>
          )}
          <Button type="submit" disabled={isSubmitting} className="smooth-hover">
            {isSubmitting ? 'Sending...' : 'Send message'}
          </Button>
        </form>
      </Form>
    </div>
  );
}

