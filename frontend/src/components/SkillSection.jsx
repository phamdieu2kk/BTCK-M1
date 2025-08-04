import React from 'react';
import {
  Box,
  Typography,
  Container,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function SkillSection() {
  return (
    <Box sx={{  py: { xs: 4, md: 6 }, backgroundColor: '#F8FAFC' }}> {/* Đã bỏ py */}
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: { xs: 6, md: 10 },
          }}
        >
          {/* Image Section */}
          <Box
            sx={{
              width: { xs: '100%', md: '48%' },
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              px: { xs: 2, md: 0 },
            }}
          >
            <Box
              component="img"
              src="https://edupress.thimpress.com/wp-content/uploads/2023/01/your-skill.png"
              alt="Skill growth"
              sx={{
                maxWidth: '100%',
                height: 'auto',
                borderRadius: 2,
                display: 'block',
              }}
            />
          </Box>

          {/* Text Section */}
          <Box
            sx={{
              width: { xs: '100%', md: '52%' },
              textAlign: 'left',
              px: { xs: 2, md: 0 },
            }}
          >
            <Typography
              variant="h4"
              sx={{
                mb: 2,
                fontWeight: 700,
                fontSize: { xs: '1.75rem', md: '2.25rem' },
                lineHeight: 1.3,
                color: '#2D2E32',
              }}
            >
              Grow your skill with LearnPress LMS
            </Typography>

            <Typography
              variant="body1"
              sx={{
                mb: 3,
                fontSize: '1rem',
                lineHeight: 1.7,
                color: '#6A6A6A',
                maxWidth: { md: '540px' },
              }}
            >
              We denounce with righteous indignation and dislike men who are so beguiled and demoralized that cannot trouble.
            </Typography>

            <List disablePadding sx={{ mb: 3 }}>
              {[
                'Certification',
                'Free Courses',
                'Premium Class',
                'Emails Notification',
              ].map((text, i) => (
                <ListItem key={i} disableGutters sx={{ py: 0.6 }}>
                  <ListItemIcon sx={{ minWidth: 35 }}>
                    <CheckCircleIcon sx={{ color: '#FF7F43', fontSize: '1.2rem' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={text}
                    primaryTypographyProps={{
                      sx: {
                        fontSize: '1rem',
                        color: '#2D2E32',
                        fontWeight: 500,
                      },
                    }}
                  />
                </ListItem>
              ))}
            </List>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 3 }}>
              <Button
                variant="contained"
                href="#"
                target="_blank"
                sx={{
                  backgroundColor: '#FF7F43',
                  '&:hover': { backgroundColor: '#E56D32' },
                  borderRadius: 6,
                  py: 1.2,
                  px: 3,
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  boxShadow: '0 4px 10px rgba(255, 127, 67, 0.3)',
                }}
              >
                Explore Premium Theme
              </Button>

              <Button
                variant="contained"
                href="#"
                target="_blank"
                sx={{
                  backgroundColor: '#1dc007ff',
                  '&:hover': { backgroundColor: '#1ea60cff' },
                  borderRadius: 6,
                  py: 1.2,
                  px: 3,
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  textTransform: 'none',
                }}
              >
                EduPress Free Download
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
