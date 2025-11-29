import { Card, CardContent, Typography, Avatar, Box, Button } from '@mui/material';

type Order = {
    id: number;
    name: string;
    description: string;
    price: number;
    deadline?: string | null;
    category: { id: number; name: string };
    customer: { firstname: string; lastname: string; email: string; username?: string };
};

export function OrderCard({ order }: { order: Order }) {
    return (
        <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h6">{order.name}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        {order.description}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                        Category: {order.category.name}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ mt: 1 }}>
                        Price: ${order.price}
                    </Typography>
                </Box>

                <Box sx={{ width: 200, textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box>
                        <Avatar sx={{ ml: 'auto', bgcolor: 'grey.300' }}>
                            {order.customer.firstname?.[0]}
                        </Avatar>
                        <Typography variant="body2">{order.customer.firstname} {order.customer.lastname}</Typography>
                        <Typography variant="caption" color="text.secondary">{order.customer.email}</Typography>
                    </Box>
                    <Button variant="outlined" size="small" sx={{ mt: 1 }}>
                        Details
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
}