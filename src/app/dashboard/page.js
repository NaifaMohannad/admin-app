'use client';

import MainLayout from '@/components/layout/MainLayout';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
} from '@mui/material';
import {
  ShoppingBag,
  Category,
  TrendingUp,
  People,
} from '@mui/icons-material';

const stats = [
  { title: 'Total Products', value: '120', icon: <ShoppingBag />, color: '#1565C0' },
  { title: 'Total Categories', value: '12', icon: <Category />, color: '#00897B' },
  { title: 'Total Sales', value: '$9,400', icon: <TrendingUp />, color: '#7B1FA2' },
  { title: 'Total Users', value: '340', icon: <People />, color: '#C62828' },
];

export default function DashboardPage() {
  return (
    <MainLayout>
      <Box>
        <Typography variant="h4" fontWeight={700} mb={1}>
          Welcome Back! 👋
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          Here's what's happening in your store today.
        </Typography>

        {/* Stats Cards */}
        <Grid container spacing={3}>
          {stats.map((stat) => (
            <Grid item xs={12} sm={6} md={3} key={stat.title}>
              <Card>
                <CardContent
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 3,
                  }}
                >
                  <Box
                    sx={{
                      backgroundColor: stat.color,
                      borderRadius: 3,
                      p: 1.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {stat.title}
                    </Typography>
                    <Typography variant="h5" fontWeight={700}>
                      {stat.value}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </MainLayout>
  );
}