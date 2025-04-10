import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Grid,
  Typography,
  Button,
  TextField,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

const topics = [
  {
    id: 1,
    title: 'Best RPG Games 2024',
    author: 'GameMaster',
    replies: 45,
    views: 1200,
    lastPost: '2024-03-15',
  },
  {
    id: 2,
    title: 'Looking for Squad Members',
    author: 'ProGamer',
    replies: 12,
    views: 350,
    lastPost: '2024-03-14',
  },
  {
    id: 3,
    title: 'New Game Release Discussion',
    author: 'NewsBot',
    replies: 89,
    views: 2500,
    lastPost: '2024-03-13',
  },
];

const Forum = () => {
  // categoryId will be used when we implement API integration
  const { categoryId } = useParams();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1">
            Forum Topics
          </Typography>
          <Button variant="contained" color="primary">
            Create New Topic
          </Button>
        </Box>
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ mb: 3 }}
        />
      </Grid>
      <Grid item xs={12}>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Topic</TableCell>
                <TableCell>Author</TableCell>
                <TableCell align="right">Replies</TableCell>
                <TableCell align="right">Views</TableCell>
                <TableCell align="right">Last Post</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {topics.map((topic) => (
                <TableRow key={topic.id} hover>
                  <TableCell component="th" scope="row">
                    <Typography variant="subtitle1">{topic.title}</Typography>
                  </TableCell>
                  <TableCell>{topic.author}</TableCell>
                  <TableCell align="right">{topic.replies}</TableCell>
                  <TableCell align="right">{topic.views}</TableCell>
                  <TableCell align="right">{topic.lastPost}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
};

export default Forum; 