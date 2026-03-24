'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  Menu,
  Dashboard,
  ShoppingBag,
  Category,
  Logout,
  AdminPanelSettings,
} from '@mui/icons-material';

const menuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
  { text: 'Products', icon: <ShoppingBag />, path: '/products' },
  { text: 'Categories', icon: <Category />, path: '/categories' },
];

export default function TopBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  const getPageTitle = () => {
    if (pathname === '/dashboard') return 'Dashboard';
    if (pathname === '/products') return 'Products';
    if (pathname === '/products/create') return 'Create Product';
    if (pathname.includes('/products/edit')) return 'Edit Product';
    if (pathname === '/categories') return 'Categories';
    return 'Admin Panel';
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          width: { md: 'calc(100% - 260px)' },
          ml: { md: '260px' },
          backgroundColor: '#fff',
          color: 'text.primary',
          boxShadow: '0px 2px 10px rgba(0,0,0,0.08)',
        }}
      >
        <Toolbar>
          {/* Hamburger for mobile */}
          <IconButton
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <Menu />
          </IconButton>

          {/* Page Title */}
          <Typography variant="h5" fontWeight={700} sx={{ flex: 1 }}>
            {getPageTitle()}
          </Typography>

          {/* Avatar */}
          <Avatar
            sx={{
              bgcolor: 'primary.main',
              width: 38,
              height: 38,
              cursor: 'pointer',
            }}
          >
            A
          </Avatar>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{ display: { md: 'none' } }}
        PaperProps={{
          sx: {
            width: 260,
            background: 'linear-gradient(180deg, #1A223F 0%, #0D47A1 100%)',
          },
        }}
      >
        {/* Logo */}
        <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
          <AdminPanelSettings sx={{ color: '#fff', fontSize: 36 }} />
          <Typography variant="h6" color="white" fontWeight={700}>
            Admin Panel
          </Typography>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

        {/* Menu Items */}
        <List sx={{ flex: 1, px: 2, py: 2 }}>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => {
                  router.push(item.path);
                  setMobileOpen(false);
                }}
                sx={{
                  borderRadius: 2,
                  backgroundColor:
                    pathname === item.path
                      ? 'rgba(255,255,255,0.15)'
                      : 'transparent',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color:
                      pathname === item.path
                        ? '#fff'
                        : 'rgba(255,255,255,0.6)',
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  sx={{
                    color:
                      pathname === item.path
                        ? '#fff'
                        : 'rgba(255,255,255,0.6)',
                    '& .MuiTypography-root': { fontWeight: 600 },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

        {/* Logout */}
        <Box sx={{ p: 2 }}>
          <ListItemButton
            onClick={handleLogout}
            sx={{
              borderRadius: 2,
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
            }}
          >
            <ListItemIcon
              sx={{ color: 'rgba(255,255,255,0.6)', minWidth: 40 }}
            >
              <Logout />
            </ListItemIcon>
            <ListItemText
              primary="Logout"
              sx={{
                color: 'rgba(255,255,255,0.6)',
                '& .MuiTypography-root': { fontWeight: 600 },
              }}
            />
          </ListItemButton>
        </Box>
      </Drawer>
    </>
  );
}