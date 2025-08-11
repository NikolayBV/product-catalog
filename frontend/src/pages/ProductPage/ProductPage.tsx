import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
    Card,
    Image,
    Text,
    Group,
    Badge,
    Button,
    SimpleGrid,
    Divider,
    Stack,
    Title,
    LoadingOverlay,
    Alert
} from '@mantine/core';
import { IconShoppingCart, IconArrowLeft } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import {getProduct} from "../../api/client";
import {formatImgUrl} from "../../utils/functions";

export const ProductPage = () => {
    const { id } = useParams<{ id: string }>();

    const { data: product, isLoading, error } = useQuery({
        queryKey: ['product', id],
        queryFn: () => getProduct(id!),
    });

    if (isLoading) return <LoadingOverlay visible />;

    if (error || !product) {
        return (
            <Alert color="red" title="Ошибка">
                Товар не найден
            </Alert>
        );
    }

    const hasDiscount = product.salePrice !== null && product.salePrice < product.price;

    return (
        <Stack>
            <Button
                component={Link}
                to="/products"
                variant="subtle"
                leftSection={<IconArrowLeft size={14} />}
                w="fit-content"
            >
                Назад к каталогу
            </Button>

            <Card shadow="sm" padding="lg" radius="md" withBorder>
                <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
                    <Image
                        src={formatImgUrl(product.image)}
                        alt={product.name}
                        radius="md"
                        fit="contain"
                        height={400}
                    />

                    <Stack>
                        <Title order={2}>{product.name}</Title>

                        <Text c="dimmed">Артикул: {product.sku}</Text>

                        <Group gap="xs">
                            {hasDiscount ? (
                                <>
                                    <Badge color="red" size="xl" variant="light">
                                        {product.salePrice} ₽
                                    </Badge>
                                    <Text td="line-through" c="dimmed" size="lg">
                                        {product.price} ₽
                                    </Text>
                                </>
                            ) : (
                                <Badge color="blue" size="xl" variant="light">
                                    {product.price} ₽
                                </Badge>
                            )}
                        </Group>

                        <Divider my="sm" />

                        <Text size="lg">{product.description}</Text>

                        <Group mt="auto">
                            <Button
                                leftSection={<IconShoppingCart size={18} />}
                                size="lg"
                            >
                                Добавить в корзину
                            </Button>
                            <Button variant="outline" size="lg">
                                Купить сейчас
                            </Button>
                        </Group>
                    </Stack>
                </SimpleGrid>
            </Card>
            
            <Card withBorder>
                <Title order={3} mb="md">Информация</Title>
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                    <div>
                        <Text c="dimmed">Добавлен</Text>
                        <Text>{new Date(product.createdAt).toLocaleDateString()}</Text>
                    </div>
                    <div>
                        <Text c="dimmed">Обновлён</Text>
                        <Text>{new Date(product.updatedAt).toLocaleDateString()}</Text>
                    </div>
                </SimpleGrid>
            </Card>
        </Stack>
    );
};