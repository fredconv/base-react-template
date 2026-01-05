import { Form } from 'react-router';
import type { Route } from './+types/_public.contact';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';

const ContactSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
});

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();

  const result = ContactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    };
  }

  // Simuler l'envoi du formulaire
  console.log('Contact form submitted:', result.data);

  return {
    success: true,
    message: 'Votre message a été envoyé avec succès !',
  };
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Contact - Base React Template' },
    { name: 'description', content: 'Contactez-nous' },
  ];
}

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className='container mx-auto px-4 py-16 max-w-2xl'>
      <h1 className='text-4xl font-bold mb-8'>{t('common.contact')}</h1>
      <Form method='post' className='space-y-6'>
        <div>
          <label htmlFor='name' className='block text-sm font-medium mb-2'>
            Nom
          </label>
          <input
            type='text'
            id='name'
            name='name'
            required
            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          />
        </div>

        <div>
          <label htmlFor='email' className='block text-sm font-medium mb-2'>
            Email
          </label>
          <input
            type='email'
            id='email'
            name='email'
            required
            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          />
        </div>

        <div>
          <label htmlFor='message' className='block text-sm font-medium mb-2'>
            Message
          </label>
          <textarea
            id='message'
            name='message'
            rows={5}
            required
            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
          />
        </div>

        <button
          type='submit'
          className='w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium'>
          Envoyer
        </button>
      </Form>
    </div>
  );
}
