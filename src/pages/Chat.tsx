import React, {useState, useEffect, useRef} from 'react';
import {useQuery, useQueryClient} from '@tanstack/react-query';
import {io, Socket} from 'socket.io-client';
import {
    Box,
    Paper,
    TextField,
    IconButton,
    Typography,
    CircularProgress,
    Avatar,
    Divider,
    useTheme
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import {Link, useParams} from "react-router-dom";
import {useUserStore} from "../store/userStore.ts";
import {errorToastify} from "../utils/toasts/errorToastify.ts";

interface Message {
    id: number;
    content: string;
    createdAt: string;
    sender: {
        id: number;
        firstName: string;
        lastName: string;
    };
    senderId: number;
}

export const OrderChat = () => {
    const {orderId} = useParams<{ orderId: string }>();

    const [message, setMessage] = useState('');
    const [socket, setSocket] = useState<Socket | null>(null);
    const [wsError, setWsError] = useState<any | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const queryClient = useQueryClient();
    const theme = useTheme();

    const token = localStorage.getItem('token');
    const userInfo = useUserStore((state) => state.userInfo);

    const {data: messages = [], isLoading, error: errorGettingHistory} = useQuery({
        queryKey: ['chatHistory', orderId],
        queryFn: async () => {
            const response = await fetch(`http://localhost:4000/chat/history/${orderId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to load chat history');
            }

            return response.json();
        }
    });

    useEffect(() => {
        const newSocket = io('http://localhost:4000', {
            auth: {
                token: token
            },
            transports: ['websocket']
        });

        newSocket.on('connect', () => {
            console.log('Connected to WebSocket');
            setWsError(null);

            newSocket.emit('joinOrderRoom', orderId);
        });

        newSocket.on('error', (error: string) => {
            setWsError(error);
        });

        newSocket.on('newMessage', (newMessage: Message) => {
            queryClient.setQueryData(['chatHistory', orderId], (old: Message[] = []) => {
                return [...old, newMessage];
            });
        });

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSocket(newSocket);

        return () => {
            newSocket.close();
        };
    }, [orderId, token, queryClient]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({behavior: 'smooth'});
    }, [messages]);

    useEffect(() => {
        if (wsError) {
            errorToastify(wsError.message);
        }
    }, [wsError]);

    useEffect(() => {
        if (errorGettingHistory) {
            errorToastify('Не вдалося завантажити історію чату');
        }
    }, [errorGettingHistory]);

    const handleSendMessage = () => {
        if (!message.trim() || !socket) return;

        socket.emit('sendMessage', {
            orderId,
            content: message.trim()
        });

        setMessage('');
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    if (errorGettingHistory || wsError) {
        return (
            <Box
                mt={15}
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                borderRadius={2}
                gap={2}
            >
                <Link
                    to="/"
                    style={{
                        border: "1px solid #1976d2",
                        borderRadius: "4px",
                        padding: "3px",
                        textDecoration: "none",
                        color: "#1976d2",
                        fontWeight: 500,
                        fontSize: "16px",
                    }}
                >
                    Return home
                </Link>
            </Box>
        );
    }

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress/>
            </Box>
        );
    }

    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: 'calc(100vh - 64px)',
            mt: {xs: 2, sm: 2},
        }}>
            <Box sx={{flex: 1, overflowY: 'auto', p: 2}}>
                {messages.length === 0 ? (
                    <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                        <Typography color="text.secondary">
                            Немає повідомлень. Почніть розмову!
                        </Typography>
                    </Box>
                ) : (
                    messages.map((msg: any) => {
                        console.log(msg)
                        const isOwnMessage = msg.senderId === userInfo?.id;
                        const paperBg = isOwnMessage
                            ? theme.palette.primary.main
                            : theme.palette.background.paper;
                        const paperColor = isOwnMessage
                            ? theme.palette.getContrastText(theme.palette.primary.main)
                            : theme.palette.text.primary;
                        return (
                            <Box
                                key={msg.id}
                                sx={{
                                    display: 'flex',
                                    justifyContent: isOwnMessage ? 'flex-end' : 'flex-start',
                                    mb: 2
                                }}
                            >
                                <Box
                                    sx={{
                                        maxWidth: '70%',
                                        display: 'flex',
                                        flexDirection: isOwnMessage ? 'row-reverse' : 'row',
                                        gap: 1
                                    }}
                                >
                                    <Avatar
                                        sx={{bgcolor: isOwnMessage ? theme.palette.primary.main : theme.palette.grey[700]}}>
                                        {msg.sender.firstname[0]}{msg.sender.lastname[0]}
                                    </Avatar>
                                    <Box>
                                        <Paper
                                            elevation={1}
                                            sx={{
                                                p: 1.5,
                                                bgcolor: paperBg,
                                                color: paperColor,
                                                borderRadius: 2
                                            }}
                                        >
                                            {!isOwnMessage && (
                                                <Typography variant="caption"
                                                            sx={{fontWeight: 600, display: 'block', mb: 0.5}}>
                                                    {msg.sender.firstName} {msg.sender.lastName}
                                                </Typography>
                                            )}
                                            <Typography variant="body1" sx={{wordBreak: 'break-word'}}>
                                                {msg.text}
                                            </Typography>
                                        </Paper>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            sx={{
                                                display: 'block',
                                                mt: 0.5,
                                                textAlign: isOwnMessage ? 'right' : 'left',
                                                px: 1
                                            }}
                                        >
                                            {new Date(msg.createdAt).toLocaleTimeString('uk-UA', {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        );
                    })
                )}
                <div ref={messagesEndRef}/>
            </Box>
            <Divider/>
            <Paper elevation={3}
                   sx={{p: 2, borderRadius: 0, position: 'sticky', bottom: 0, bgcolor: theme.palette.background.paper}}>
                <Box display="flex" gap={1}>
                    <TextField
                        fullWidth
                        multiline
                        maxRows={4}
                        placeholder="Введіть повідомлення..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        variant="outlined"
                        size="small"
                    />
                    <IconButton
                        color="primary"
                        onClick={handleSendMessage}
                        disabled={!message.trim() || !socket}
                        sx={{
                            bgcolor: 'primary.main',
                            color: 'white',
                            '&:hover': {
                                bgcolor: 'primary.dark'
                            },
                            '&:disabled': {
                                bgcolor: 'action.disabledBackground'
                            }
                        }}
                    >
                        <SendIcon/>
                    </IconButton>
                </Box>
            </Paper>
        </Box>
    );
};
