'use client';

import { createProcess } from '@/actions/create-process';
import { createCaseSchema } from '@/infra/domain/cases/cases.schema';
import { CreateCaseRequest } from '@/infra/domain/cases/cases.types';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

export const useCreateCase = (onSuccess?: () => void) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<CreateCaseRequest>({ resolver: zodResolver(createCaseSchema) });

    const { mutateAsync: handleCreateCase, isPending, error } = useMutation({
        mutationFn: createProcess,
        onSuccess: () => {
            reset();
            onSuccess?.();
        },
    });

    const onSubmit = handleSubmit((data) => handleCreateCase(data));

    return { register, onSubmit, errors, isPending, error };
};
