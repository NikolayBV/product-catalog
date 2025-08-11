import { useForm } from '@mantine/form';
import { TextInput, NumberInput, Textarea, Button, Group, Stack } from '@mantine/core';
import { z } from 'zod';
import { zod4Resolver } from 'mantine-form-zod-resolver';
import { useMutation } from '@tanstack/react-query';
import { createProduct, updateProduct } from '../api/client';
import {Product} from "../utils/interfaces";

const productSchema = z.object({
    sku: z.string().min(3, 'Артикул должен содержать минимум 3 символа'),
    name: z.string().min(3, 'Название должно содержать минимум 3 символа'),
    description: z.string().min(10, 'Описание должно содержать минимум 10 символов'),
    price: z.preprocess((val) => Number(val), z.number().min(0.01, 'Цена должна быть больше 0')),
    salePrice: z.preprocess((val) => val === null ? null : Number(val), z.number().min(0.01).nullable()),
    image: z.string().optional().nullable(),
});

interface ProductFormProps {
    product?: Product | null;
    onSuccess: () => void;
}

export const ProductForm = ({ product, onSuccess }: ProductFormProps) => {
    const form = useForm({
        initialValues: {
            sku: product?.sku || '',
            name: product?.name || '',
            description: product?.description || '',
            price: product?.price,
            salePrice: product?.salePrice || null,
            image: product?.image || "",
        },
        validate: zod4Resolver(productSchema),
    });

    const createMutation = useMutation({
        mutationFn: createProduct,
        onSuccess,
    });

    const updateMutation = useMutation({
        mutationFn: (data: Partial<Product>) => updateProduct(product!.id, data),
        onSuccess,
    });

    const handleSubmit = (values: typeof form.values) => {
        const baseData = {
            sku: values.sku,
            name: values.name,
            description: values.description,
            price: values.price,
            salePrice: values.salePrice || null,
            image: values.image || "",
        };

        if (product) {
            updateMutation.mutate(baseData);
        } else {
            createMutation.mutate(baseData as Omit<Product, 'id' | 'createdAt' | 'updatedAt'>);
        }
    };

    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack>
                <TextInput
                    label="Артикул"
                    placeholder="Введите артикул товара"
                    {...form.getInputProps('sku')}
                />

                <TextInput
                    label="Название"
                    placeholder="Введите название товара"
                    {...form.getInputProps('name')}
                />

                <Textarea
                    label="Описание"
                    placeholder="Введите описание товара"
                    {...form.getInputProps('description')}
                    autosize
                    minLength={10}
                />

                <NumberInput
                    label="Цена"
                    placeholder="Введите цену"
                    min={0}
                    decimalScale={2}
                    {...form.getInputProps('price')}
                />

                <NumberInput
                    label="Цена со скидкой (необязательно)"
                    placeholder="Введите цену со скидкой"
                    min={0}
                    decimalScale={2}
                    {...form.getInputProps('salePrice')}
                    allowNegative={false}
                />

                <TextInput
                    label="URL изображения"
                    placeholder="Введите URL изображения"
                    disabled
                    {...form.getInputProps('image')}
                />

                <Group justify="flex-end" mt="md">
                    <Button
                        type="submit"
                        loading={createMutation.isPending || updateMutation.isPending}
                    >
                        {product ? 'Сохранить' : 'Создать'}
                    </Button>
                </Group>
            </Stack>
        </form>
    );
};