import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },
  singletons: {
    resume: singleton({
      label: 'Resume & Documents',
      path: 'src/content/resume/index',
      format: { data: 'json' },
      schema: {
        headline: fields.text({
          label: 'Resume Headline / Title',
          defaultValue: 'Yasmin Khalid — Full Stack Software Engineer',
        }),
        summary: fields.text({
          label: 'Executive Summary',
          multiline: true,
          defaultValue:
            'Full Stack Developer specializing in Angular and ASP.NET Core, building high-reliability enterprise systems, microfrontends, and business-focused web products.',
        }),
        resumeFile: fields.file({
          label: 'Resume Document (PDF)',
          description: 'Upload your latest resume PDF here',
          directory: 'public/uploads',
          publicPath: '/uploads/',
        }),
        lastUpdated: fields.text({
          label: 'Last Updated Date',
          defaultValue: 'October 2026',
        }),
      },
    }),
  },
  collections: {
    caseStudies: collection({
      label: 'Featured Products & Case Studies',
      slugField: 'title',
      path: 'src/content/case-studies/*',
      format: { data: 'json' },
      schema: {
        title: fields.slug({ name: { label: 'Project Title' } }),
        description: fields.text({ label: 'Short Description', multiline: true }),
        image: fields.text({
          label: 'Thumbnail / Image URL (e.g. /Vaucher.png or /ComingSoon.png)',
          defaultValue: '/ComingSoon.png',
        }),
        stack: fields.array(fields.text({ label: 'Technology' }), {
          label: 'Tech Stack (e.g. Angular, ASP.NET, MongoDB)',
          itemLabel: (props) => props.value || 'Tech',
        }),
        role: fields.text({ label: 'Your Role (e.g. Lead Full Stack Developer)' }),
        timeline: fields.text({ label: 'Timeline (e.g. 3 Months (Q2 2025))' }),
        client: fields.text({ label: 'Client Type (optional, e.g. Clinic, Bank)' }),
        featured: fields.checkbox({ label: 'Show on Homepage Featured Section', defaultValue: true }),
        order: fields.integer({ label: 'Display Order', defaultValue: 1 }),
        challenge: fields.text({ label: 'The Challenge', multiline: true }),
        solution: fields.text({ label: 'The Solution', multiline: true }),
        achievements: fields.array(fields.text({ label: 'Achievement' }), {
          label: 'Key Achievements & Impact',
          itemLabel: (props) => props.value || 'Achievement',
        }),
        codeSnippet: fields.text({ label: 'Key Implementation Code Snippet (optional)', multiline: true }),
        architectureImage: fields.text({
          label: 'Architecture Diagram Image URL (optional, e.g. /appointment-reminder-architecture.svg)',
        }),
      },
    }),
    milestones: collection({
      label: 'Career Milestones & Experience',
      slugField: 'role',
      path: 'src/content/milestones/*',
      format: { data: 'json' },
      schema: {
        role: fields.slug({ name: { label: 'Role Title' } }),
        company: fields.text({ label: 'Company' }),
        organization: fields.text({ label: 'Organization / Client (Optional)' }),
        location: fields.text({ label: 'Location (e.g. Kuala Lumpur, Malaysia)' }),
        year: fields.text({ label: 'Year or Period (e.g. Sep 2025 — Apr 2026)' }),
        timelineLabel: fields.text({ label: 'Timeline Short Label (e.g. 2025–2026 Enterprise)' }),
        verticalLabel: fields.text({ label: 'Vertical Badge (e.g. SEB / Banking)' }),
        type: fields.text({ label: 'Milestone Type (e.g. Full-Time Enterprise, Corporate Internship)' }),
        badge: fields.text({ label: 'Badge (e.g. Pension & Insurance Systems)' }),
        summary: fields.text({ label: 'Summary', multiline: true }),
        highlights: fields.array(fields.text({ label: 'Highlight' }), {
          label: 'Key Highlights',
          itemLabel: (props) => props.value || 'Highlight',
        }),
        skills: fields.array(fields.text({ label: 'Skill' }), {
          label: 'Skills Used',
          itemLabel: (props) => props.value || 'Skill',
        }),
        metricLabel: fields.text({ label: 'Metric Label (Optional, e.g. Time Saved)' }),
        metricValue: fields.text({ label: 'Metric Value (Optional, e.g. ~6 hrs/week)' }),
        order: fields.integer({ label: 'Display Order (1 = earliest, 3 = latest)', defaultValue: 1 }),
      },
    }),
    education: collection({
      label: 'Education & Academic Background',
      slugField: 'role',
      path: 'src/content/education/*',
      format: { data: 'json' },
      schema: {
        role: fields.slug({ name: { label: 'Degree or Qualification Title' } }),
        company: fields.text({ label: 'University or Institution' }),
        organization: fields.text({ label: 'Faculty / Campus (Optional)' }),
        location: fields.text({ label: 'Location (e.g. Kuala Lumpur, Malaysia)' }),
        year: fields.text({ label: 'Year or Period (e.g. 2022 — 2025)' }),
        timelineLabel: fields.text({ label: 'Short Label (e.g. Software Eng)' }),
        verticalLabel: fields.text({ label: 'Abbreviation Badge (e.g. B.IT (Hons.))' }),
        type: fields.text({ label: 'Education Level (e.g. Higher Education, Academic Milestone)' }),
        badge: fields.text({ label: 'Specialization Badge (e.g. Software Engineering)' }),
        summary: fields.text({ label: 'Summary', multiline: true }),
        highlights: fields.array(fields.text({ label: 'Highlight' }), {
          label: 'Key Academic Highlights',
          itemLabel: (props) => props.value || 'Highlight',
        }),
        skills: fields.array(fields.text({ label: 'Skill' }), {
          label: 'Core Coursework & Technologies',
          itemLabel: (props) => props.value || 'Skill',
        }),
        metricLabel: fields.text({ label: 'Honor / Merit Label (e.g. Degree Honor)' }),
        metricValue: fields.text({ label: 'Honor / Merit Value (e.g. First Class)' }),
        order: fields.integer({ label: 'Display Order', defaultValue: 1 }),
      },
    }),
  },
});
