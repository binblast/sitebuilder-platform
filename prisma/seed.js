const { PrismaClient } = require("@prisma/client");
const { hash } = require("bcryptjs");

const prisma = new PrismaClient();

const landingSchema = {
  fields: [
    { key: "heroHeadline", label: "Hero Headline", type: "text" },
    { key: "heroSubheadline", label: "Hero Subheadline", type: "textarea" },
    { key: "ctaText", label: "Button Text", type: "text" },
    { key: "ctaLink", label: "Button Link", type: "text" },
    { key: "feature1Title", label: "Feature 1 Title", type: "text" },
    { key: "feature1Desc", label: "Feature 1 Description", type: "textarea" },
    { key: "feature2Title", label: "Feature 2 Title", type: "text" },
    { key: "feature2Desc", label: "Feature 2 Description", type: "textarea" },
    { key: "feature3Title", label: "Feature 3 Title", type: "text" },
    { key: "feature3Desc", label: "Feature 3 Description", type: "textarea" },
    { key: "footerText", label: "Footer Text", type: "text" },
  ],
};

const landingDefaults = {
  heroHeadline: "Build something amazing",
  heroSubheadline: "Get your site live in minutes with our simple templates. No code required.",
  ctaText: "Get started",
  ctaLink: "#",
  feature1Title: "Fast & simple",
  feature1Desc: "Pick a template, add your content, and go live.",
  feature2Title: "Your domain",
  feature2Desc: "Connect your custom domain with one click.",
  feature3Title: "Hosting included",
  feature3Desc: "We handle hosting so you can focus on your business.",
  footerText: "© Your Company. All rights reserved.",
};

const portfolioSchema = {
  fields: [
    { key: "name", label: "Your Name", type: "text" },
    { key: "tagline", label: "Tagline", type: "text" },
    { key: "bio", label: "Short Bio", type: "textarea" },
    { key: "project1Title", label: "Project 1 Title", type: "text" },
    { key: "project1Desc", label: "Project 1 Description", type: "textarea" },
    { key: "project1Link", label: "Project 1 Link", type: "text" },
    { key: "project2Title", label: "Project 2 Title", type: "text" },
    { key: "project2Desc", label: "Project 2 Description", type: "textarea" },
    { key: "project2Link", label: "Project 2 Link", type: "text" },
    { key: "contactEmail", label: "Contact Email", type: "text" },
    { key: "footerText", label: "Footer Text", type: "text" },
  ],
};

const portfolioDefaults = {
  name: "Jane Doe",
  tagline: "Designer & Developer",
  bio: "I create beautiful digital experiences. Based in NYC.",
  project1Title: "Project Alpha",
  project1Desc: "A modern web application built with care.",
  project1Link: "#",
  project2Title: "Project Beta",
  project2Desc: "Brand identity and website for a startup.",
  project2Link: "#",
  contactEmail: "hello@example.com",
  footerText: "© 2024. All rights reserved.",
};

const blogSchema = {
  fields: [
    { key: "siteName", label: "Site Name", type: "text" },
    { key: "tagline", label: "Tagline", type: "text" },
    { key: "post1Title", label: "Post 1 Title", type: "text" },
    { key: "post1Excerpt", label: "Post 1 Excerpt", type: "textarea" },
    { key: "post1Link", label: "Post 1 Link", type: "text" },
    { key: "post2Title", label: "Post 2 Title", type: "text" },
    { key: "post2Excerpt", label: "Post 2 Excerpt", type: "textarea" },
    { key: "post2Link", label: "Post 2 Link", type: "text" },
    { key: "footerText", label: "Footer Text", type: "text" },
  ],
};

const blogDefaults = {
  siteName: "My Blog",
  tagline: "Thoughts and updates",
  post1Title: "Welcome to my blog",
  post1Excerpt: "This is the first post. Share your ideas with the world.",
  post1Link: "#",
  post2Title: "Getting started",
  post2Excerpt: "Tips for launching your first site.",
  post2Link: "#",
  footerText: "© My Blog. Subscribe for more.",
};

async function main() {
  await prisma.subscription.deleteMany();
  await prisma.site.deleteMany();
  await prisma.template.deleteMany();
  await prisma.plan.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  const freePlan = await prisma.plan.create({
    data: {
      name: "Free",
      slug: "free",
      priceMonthly: 0,
      maxSites: 1,
      customDomain: false,
      templateIds: "",
    },
  });

  await prisma.plan.create({
    data: {
      name: "Pro",
      slug: "pro",
      priceMonthly: 990,
      maxSites: 5,
      customDomain: true,
      templateIds: "",
    },
  });

  await prisma.plan.create({
    data: {
      name: "Business",
      slug: "business",
      priceMonthly: 2990,
      maxSites: 20,
      customDomain: true,
      templateIds: "",
    },
  });

  await prisma.template.create({
    data: {
      name: "Landing Page",
      slug: "landing",
      description: "A clean landing page with hero and features.",
      type: "One Page",
      topic: "Business",
      schema: JSON.stringify({ schema: landingSchema, defaults: landingDefaults }),
    },
  });

  await prisma.template.create({
    data: {
      name: "Portfolio",
      slug: "portfolio",
      description: "Showcase your work with a simple portfolio.",
      type: "Portfolio",
      topic: "Creative",
      schema: JSON.stringify({ schema: portfolioSchema, defaults: portfolioDefaults }),
    },
  });

  await prisma.template.create({
    data: {
      name: "Blog",
      slug: "blog",
      description: "A minimal blog layout.",
      type: "Blog",
      topic: "Personal",
      schema: JSON.stringify({ schema: blogSchema, defaults: blogDefaults }),
    },
  });

  const demoHash = await hash("demo1234", 12);
  const demoUser = await prisma.user.create({
    data: {
      email: "demo@siteforge.dev",
      name: "Demo User",
      passwordHash: demoHash,
    },
  });

  await prisma.subscription.create({
    data: {
      userId: demoUser.id,
      planId: freePlan.id,
      status: "active",
    },
  });

  console.log("Seed complete. Demo user: demo@siteforge.dev / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
