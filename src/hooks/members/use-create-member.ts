'use client';

import { createMember } from '@/actions/create-member';
import { createMemberSchema } from '@/infra/domain/members/members.schema';
import { CreateMemberRequest } from '@/infra/domain/members/members.types';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

export const useCreateMember = (onSuccess?: () => void) => {
    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm<CreateMemberRequest>({ resolver: zodResolver(createMemberSchema) });

    const { mutateAsync: handleCreateMember, isPending, error } = useMutation({
        mutationFn: createMember,
        onSuccess: () => {
            reset();
            onSuccess?.();
        },
    });

    const onSubmit = handleSubmit((data) => handleCreateMember(data));

    const role = watch('role');

    return { register, onSubmit, errors, isPending, error, role };
};
