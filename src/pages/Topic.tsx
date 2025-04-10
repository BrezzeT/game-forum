import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Box,
  Avatar,
  Divider,
  Tooltip,
  Snackbar,
} from '@mui/material';
import { ThumbUp, FormatQuote } from '@mui/icons-material';
import { InputChangeEvent } from '../types/events';

interface Post {
  id: number;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  likes: number;
}

const initialPosts: Post[] = [
  {
    id: 1,
    author: 'GameMaster',
    avatar: 'G',
    content: 'I think this game has great potential! The graphics are amazing and the gameplay is smooth.',
    timestamp: '2024-03-15 14:30',
    likes: 5,
  },
  {
    id: 2,
    author: 'ProGamer',
    avatar: 'P',
    content: 'I agree! The multiplayer mode is especially fun. Anyone want to team up?',
    timestamp: '2024-03-15 15:45',
    likes: 3,
  },
  {
    id: 3,
    author: 'NewsBot',
    avatar: 'N',
    content: 'Just wanted to share that there will be a major update next month with new features!',
    timestamp: '2024-03-15 16:20',
    likes: 8,
  },
];

const Topic = () => {
  // topicId will be used when we implement API integration
  const { topicId } = useParams();
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [replyContent, setReplyContent] = useState('');
  const [quoteContent, setQuoteContent] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleReplyChange = (e: InputChangeEvent) => {
    setReplyContent(e.target.value);
  };

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
    setSnackbarMessage('Post liked!');
    setSnackbarOpen(true);
  };

  const handleQuote = (content: string) => {
    setQuoteContent(`> ${content}\n\n`);
    setReplyContent(`${quoteContent}Your reply here...`);
    setSnackbarMessage('Text quoted! You can now reply to it.');
    setSnackbarOpen(true);
  };

  const handleSubmitReply = () => {
    if (!replyContent.trim()) {
      setSnackbarMessage('Please write something before submitting.');
      setSnackbarOpen(true);
      return;
    }

    const newPost: Post = {
      id: posts.length + 1,
      author: 'You', // В реальном приложении здесь будет текущий пользователь
      avatar: 'Y',
      content: replyContent,
      timestamp: new Date().toLocaleString(),
      likes: 0,
    };

    setPosts([...posts, newPost]);
    setReplyContent('');
    setQuoteContent('');
    setSnackbarMessage('Reply posted successfully!');
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography 
          variant="h4" 
          component="h1" 
          gutterBottom
          sx={{
            color: 'primary.main',
            fontWeight: 'bold',
            borderBottom: '2px solid',
            borderColor: 'primary.main',
            pb: 1
          }}
        >
          Best RPG Games 2024
        </Typography>
      </Grid>
      <Grid item xs={12}>
        {posts.map((post) => (
          <Card 
            key={post.id} 
            sx={{ 
              mb: 2,
              '&:hover': {
                boxShadow: 6,
                transform: 'translateY(-2px)',
                transition: 'all 0.2s ease-in-out'
              }
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar 
                  sx={{ 
                    bgcolor: 'secondary.main',
                    mr: 2,
                    width: 48,
                    height: 48,
                    fontSize: '1.2rem',
                    fontWeight: 'bold'
                  }}
                >
                  {post.avatar}
                </Avatar>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography 
                    variant="subtitle1" 
                    sx={{ 
                      fontWeight: 'bold',
                      color: 'primary.main'
                    }}
                  >
                    {post.author}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color="text.secondary"
                    sx={{ fontSize: '0.8rem' }}
                  >
                    {post.timestamp}
                  </Typography>
                </Box>
              </Box>
              <Typography 
                variant="body1" 
                paragraph
                sx={{ 
                  backgroundColor: 'background.paper',
                  p: 2,
                  borderRadius: 1,
                  borderLeft: '4px solid',
                  borderColor: 'primary.main'
                }}
              >
                {post.content}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Tooltip title="Like this post">
                  <Button 
                    size="small" 
                    color="primary"
                    startIcon={<ThumbUp />}
                    onClick={() => handleLike(post.id)}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'primary.light',
                      }
                    }}
                  >
                    {post.likes}
                  </Button>
                </Tooltip>
                <Tooltip title="Quote this post">
                  <Button
                    size="small"
                    color="secondary"
                    startIcon={<FormatQuote />}
                    onClick={() => handleQuote(post.content)}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'secondary.light',
                      }
                    }}
                  >
                    Quote
                  </Button>
                </Tooltip>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Grid>
      <Grid item xs={12}>
        <Divider sx={{ my: 3 }} />
        <Typography 
          variant="h6" 
          gutterBottom
          sx={{
            color: 'secondary.main',
            fontWeight: 'bold'
          }}
        >
          Post Reply
        </Typography>
        <TextField
          fullWidth
          multiline
          rows={4}
          variant="outlined"
          placeholder="Write your reply..."
          value={replyContent}
          onChange={handleReplyChange}
          sx={{ 
            mb: 2,
            '& .MuiOutlinedInput-root': {
              '&:hover fieldset': {
                borderColor: 'primary.main',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'primary.main',
              }
            }
          }}
        />
        <Button 
          variant="contained" 
          color="primary"
          onClick={handleSubmitReply}
          sx={{
            fontWeight: 'bold',
            px: 4,
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: 2,
            }
          }}
        >
          Submit Reply
        </Button>
      </Grid>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message={snackbarMessage}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Grid>
  );
};

export default Topic; 