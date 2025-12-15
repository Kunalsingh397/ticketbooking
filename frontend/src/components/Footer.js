import React from 'react';
import { Box, Container, Grid, Typography, Link, IconButton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Facebook, Twitter, Instagram, LinkedIn, YouTube } from '@mui/icons-material';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Blog'] },
    { 
      title: 'Help', 
      links: [
        { text: 'Contact Us', to: '/contact' },
        { text: 'FAQs', to: '/faq' },
        { text: 'Terms of Service', to: '/terms' },
        { text: 'Privacy Policy', to: '/privacy' }
      ] 
    },
    { 
      title: 'Follow Us', 
      links: [
        { text: 'Facebook', icon: <Facebook />, href: 'https://facebook.com' },
        { text: 'Twitter', icon: <Twitter />, href: 'https://twitter.com' },
        { text: 'Instagram', icon: <Instagram />, href: 'https://instagram.com' },
        { text: 'LinkedIn', icon: <LinkedIn />, href: 'https://linkedin.com' },
      ] 
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
        pt: 6,
        pb: 3,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between">
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>
              TicketMaster
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Your one-stop destination for booking tickets to the best shows, plays, and musicals in town.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <IconButton aria-label="Facebook" color="primary" href="https://facebook.com" target="_blank">
                <Facebook />
              </IconButton>
              <IconButton aria-label="Twitter" color="primary" href="https://twitter.com" target="_blank">
                <Twitter />
              </IconButton>
              <IconButton aria-label="Instagram" color="primary" href="https://instagram.com" target="_blank">
                <Instagram />
              </IconButton>
              <IconButton aria-label="YouTube" color="primary" href="https://youtube.com" target="_blank">
                <YouTube />
              </IconButton>
            </Box>
          </Grid>

          {footerLinks.map((column) => (
            <Grid item xs={12} sm={6} md={2} key={column.title}>
              <Typography variant="subtitle1" color="text.primary" gutterBottom sx={{ fontWeight: 'bold' }}>
                {column.title}
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                {column.links.map((link, index) => (
                  <li key={index} style={{ marginBottom: '8px' }}>
                    {link.to ? (
                      <Link
                        component={RouterLink}
                        to={link.to}
                        color="text.secondary"
                        variant="body2"
                        underline="hover"
                        sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                      >
                        {link.icon && <span>{link.icon}</span>}
                        {link.text || link}
                      </Link>
                    ) : link.href ? (
                      <Link
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        color="text.secondary"
                        variant="body2"
                        underline="hover"
                        sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                      >
                        {link.icon && <span>{link.icon}</span>}
                        {link.text || link}
                      </Link>
                    ) : (
                      <Typography variant="body2" color="text.secondary" sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}>
                        {link}
                      </Typography>
                    )}
                  </li>
                ))}
              </Box>
            </Grid>
          ))}

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" color="text.primary" gutterBottom sx={{ fontWeight: 'bold' }}>
              Newsletter
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Subscribe to our newsletter for the latest updates and offers.
            </Typography>
            <Box component="form" sx={{ display: 'flex', gap: 1 }}>
              <input
                type="email"
                placeholder="Your email"
                style={{
                  flexGrow: 1,
                  padding: '8px 12px',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                  fontSize: '0.875rem',
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: '#1976d2',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Subscribe
              </button>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ mt: 6, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
          <Typography variant="body2" color="text.secondary" align="center">
            © {currentYear} TicketMaster. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
