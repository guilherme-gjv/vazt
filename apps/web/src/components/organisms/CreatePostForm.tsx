'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import dynamic from 'next/dynamic';
import { useApolloClient } from '@apollo/client/react';
import { gql } from '@apollo/client';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

import { slugify } from '@/lib/utils/slugify';
import { puckToHtml } from '@/lib/utils/sanitizePuckContent';

import { FormField } from '../molecules/FormField';
import { Input } from '../atoms/Input';
import { Button } from '../atoms/Button';
import { Label } from '../atoms/Label';

import type { PuckEditorWrapperProps } from '../molecules/PuckEditorWrapper';

const PuckEditorWrapper = dynamic<PuckEditorWrapperProps>(
  () => import('@/components/molecules/PuckEditorWrapper'),
  { ssr: false },
);

const CREATE_POST_MUTATION = gql`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) {
      post {
        id
      }
    }
  }
`;

const createPostSchema = z.object({
  title: z.string().min(1, 'O título é obrigatório'),
  slug: z.string().min(1, 'O slug é obrigatório'),
  featuredImage: z
    .any()
    .transform((files) => (files instanceof FileList ? files[0] : null))
    .optional(),
});

type CreatePostFormData = z.infer<typeof createPostSchema>;

export function CreatePostForm() {
  const client = useApolloClient();
  const router = useRouter();

  const [puckContent, setPuckContent] = useState(
    JSON.stringify({ content: [], root: { props: {} }, zones: {} }),
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreatePostFormData>({
    resolver: zodResolver(createPostSchema),
  });

  const titleValue = watch('title');

  useEffect(() => {
    setValue('slug', slugify(titleValue ?? ''));
  }, [titleValue, setValue]);

  const onSubmit = async (data: CreatePostFormData) => {
    try {
      const content = puckToHtml(JSON.parse(puckContent));

      await client.mutate({
        mutation: CREATE_POST_MUTATION,
        variables: {
          input: {
            title: data.title,
            slug: data.slug,
            content,
            status: 'PUBLISH',
          },
          file: data.featuredImage || null,
        },
      });

      toast('Post criado com sucesso!', { role: 'alert' });
      router.push('/dashboard/posts/my-posts');
    } catch (err: any) {
      console.error(err);
      toast(err.message || 'Erro ao salvar o post.', { role: 'alert' });
    }
  };

  //* render
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 md:p-8 shadow-sm space-y-8">
      <div className="max-w-4xl space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField id="title" label="Título" error={errors.title?.message}>
            <Input
              id="title"
              placeholder="e.g. Getting Started with Next.js"
              {...register('title')}
              disabled={isSubmitting}
              className="bg-gray-50/50 border-gray-100 focus:bg-white transition-all"
            />
          </FormField>

          <FormField id="slug" label="Slug" error={errors.slug?.message}>
            <Input
              id="slug"
              placeholder="gerado automaticamente"
              {...register('slug')}
              disabled={isSubmitting}
              className="bg-gray-50/50 border-gray-100 focus:bg-white transition-all"
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <FormField
            id="featuredImage"
            label="Imagem de Destaque (Opcional)"
            error={errors.featuredImage?.message as string}
          >
            <Input
              id="featuredImage"
              type="file"
              accept="image/*"
              {...register('featuredImage')}
              disabled={isSubmitting}
              className="bg-gray-50/50 border-gray-100 focus:bg-white transition-all file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
            />
          </FormField>
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-semibold text-gray-700">Conteúdo</Label>
        <div className="rounded-xl overflow-hidden border border-gray-100">
          <PuckEditorWrapper
            value={puckContent}
            onChange={(v) => setPuckContent(v)}
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 pt-4">
        <Button
          type="button"
          className="bg-orange-500 text-white font-bold px-10 py-3 rounded-full hover:bg-orange-600 transition-all shadow-md shadow-orange-100 active:scale-95 w-96 md:w-96 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Salvando...' : 'Salvar Post'}
        </Button>
      </div>
    </div>
  );
}
