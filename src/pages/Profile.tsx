import { useParams } from 'react-router-dom';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { useState } from 'react';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
};

const userData = {
  username: 'GameMaster',
  joinDate: '2023-01-15',
  posts: 156,
  topics: 23,
  reputation: 450,
  avatar: 'G',
  recentActivity: [
    { id: 1, type: 'post', title: 'Best RPG Games 2024', date: '2024-03-15' },
    { id: 2, type: 'topic', title: 'Looking for Squad Members', date: '2024-03-14' },
    { id: 3, type: 'post', title: 'New Game Release Discussion', date: '2024-03-13' },
  ],
};

const Profile = () => {
  // userId will be used when we implement API integration
  const { userId } = useParams();
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar
                sx={{ width: 100, height: 100, bgcolor: 'primary.main', fontSize: '2rem', mb: 2 }}
              >
                {userData.avatar}
              </Avatar>
              <Typography variant="h5" gutterBottom>
                {userData.username}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Member since {userData.joinDate}
              </Typography>
              <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Typography variant="h6">{userData.reputation}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Reputation
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={8}>
        <Card>
          <CardContent>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={tabValue} onChange={handleTabChange}>
                <Tab label="Activity" />
                <Tab label="Posts" />
                <Tab label="Topics" />
              </Tabs>
            </Box>
            <TabPanel value={tabValue} index={0}>
              <List>
                {userData.recentActivity.map((activity) => (
                  <ListItem key={activity.id}>
                    <ListItemText
                      primary={activity.title}
                      secondary={`${activity.type} - ${activity.date}`}
                    />
                  </ListItem>
                ))}
              </List>
            </TabPanel>
            <TabPanel value={tabValue} index={1}>
              <Typography>Posts content will be here</Typography>
            </TabPanel>
            <TabPanel value={tabValue} index={2}>
              <Typography>Topics content will be here</Typography>
            </TabPanel>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Profile; 