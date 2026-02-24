const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seeding...');

    // Create Admin User
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@jobportal.com' },
        update: {},
        create: {
            email: 'admin@jobportal.com',
            password: adminPassword,
            role: 'ADMIN',
            firstName: 'Admin',
            lastName: 'User',
            phone: '+1234567890',
            isVerified: true,
            profile: {
                create: {
                    bio: 'System Administrator'
                }
            }
        }
    });
    console.log('✅ Admin user created');

    // Create Employer User
    const employerPassword = await bcrypt.hash('employer123', 12);
    const employer = await prisma.user.upsert({
        where: { email: 'employer@company.com' },
        update: {},
        create: {
            email: 'employer@company.com',
            password: employerPassword,
            role: 'EMPLOYER',
            firstName: 'John',
            lastName: 'Employer',
            phone: '+1234567891',
            isVerified: true,
            profile: {
                create: {
                    bio: 'HR Manager at Tech Company',
                    location: 'San Francisco, CA'
                }
            }
        }
    });
    console.log('✅ Employer user created');

    // Create Job Seeker User
    const seekerPassword = await bcrypt.hash('seeker123', 12);
    const seeker = await prisma.user.upsert({
        where: { email: 'seeker@example.com' },
        update: {},
        create: {
            email: 'seeker@example.com',
            password: seekerPassword,
            role: 'JOB_SEEKER',
            firstName: 'Jane',
            lastName: 'Seeker',
            phone: '+1234567892',
            isVerified: true,
            profile: {
                create: {
                    bio: 'Full Stack Developer with 5 years of experience',
                    skills: ['JavaScript', 'React', 'Node.js', 'PostgreSQL', 'Docker'],
                    experience: 5,
                    education: 'Bachelor of Computer Science',
                    location: 'New York, NY'
                }
            }
        }
    });
    console.log('✅ Job seeker user created');

    // Create Sample Jobs
    const job1 = await prisma.job.create({
        data: {
            title: 'Senior Full Stack Developer',
            description: 'We are looking for an experienced Full Stack Developer to join our team. You will be responsible for developing and maintaining web applications using modern technologies.',
            requirements: [
                '5+ years of experience in web development',
                'Strong knowledge of JavaScript, React, and Node.js',
                'Experience with PostgreSQL or similar databases',
                'Familiarity with Docker and CI/CD pipelines'
            ],
            responsibilities: [
                'Develop and maintain web applications',
                'Collaborate with cross-functional teams',
                'Write clean, maintainable code',
                'Participate in code reviews'
            ],
            jobType: 'FULL_TIME',
            location: 'San Francisco, CA',
            salary: '$120,000 - $150,000',
            experience: '5+ years',
            companyName: 'Tech Innovations Inc.',
            companyWebsite: 'https://techinnovations.com',
            employerId: employer.id
        }
    });

    const job2 = await prisma.job.create({
        data: {
            title: 'Frontend Developer',
            description: 'Join our dynamic team as a Frontend Developer. You will work on creating beautiful and responsive user interfaces.',
            requirements: [
                '3+ years of experience with React',
                'Strong CSS and HTML skills',
                'Experience with state management (Redux, Context API)',
                'Knowledge of responsive design principles'
            ],
            responsibilities: [
                'Build reusable components',
                'Optimize application performance',
                'Ensure cross-browser compatibility',
                'Work closely with designers'
            ],
            jobType: 'REMOTE',
            location: 'Remote',
            salary: '$90,000 - $120,000',
            experience: '3-5 years',
            companyName: 'Digital Solutions LLC',
            employerId: employer.id
        }
    });

    console.log('✅ Sample jobs created');

    console.log('\n📋 Seed Data Summary:');
    console.log('Admin: admin@jobportal.com / admin123');
    console.log('Employer: employer@company.com / employer123');
    console.log('Job Seeker: seeker@example.com / seeker123');
    console.log('\n✨ Database seeding completed!');
}

main()
    .catch((e) => {
        console.error('❌ Error seeding database:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
