import { Grid, Card, CardContent, Typography, CardActionArea } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const categories = [
  {
    id: 1,
    title: 'General Discussion',
    description: 'Discuss anything related to gaming',
    topicsCount: 150,
    postsCount: 1200,
  },
  {
    id: 2,
    title: 'Game Reviews',
    description: 'Share your thoughts about games',
    topicsCount: 89,
    postsCount: 450,
  },
  {
    id: 3,
    title: 'Trading',
    description: 'Trade in-game items and accounts',
    topicsCount: 234,
    postsCount: 1800,
  },
  {
    id: 4,
    title: 'Technical Support',
    description: 'Get help with technical issues',
    topicsCount: 67,
    postsCount: 320,
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h4" component="h1" gutterBottom>
          Forum Categories
        </Typography>
      </Grid>
      {categories.map((category) => (
        <Grid item xs={12} md={6} key={category.id}>
          <Card>
            <CardActionArea onClick={() => navigate(`/forum/${category.id}`)}>
              <CardContent>
                <Typography variant="h5" component="h2" gutterBottom>
                  {category.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {category.description}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Topics: {category.topicsCount} | Posts: {category.postsCount}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Home; 