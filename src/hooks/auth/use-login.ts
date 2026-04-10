'use client';

import { signIn } from '@/actions/sign-in';
import { signInSchema } from '@/infra/domain/auth/auth.schema';
import { SignInRequest } from '@/infra/domain/auth/auth.types';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

export const useLogin = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignInRequest>({ resolver: zodResolver(signInSchema) });

    const { mutateAsync: handleLogin, isPending } = useMutation({ mutationFn: signIn });

    const onSubmit = handleSubmit((data) => handleLogin(data));

    return { register, onSubmit, errors, isPending };
};
