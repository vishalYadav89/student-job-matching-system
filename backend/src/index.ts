import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import { Job, Student, JobApplication } from './models';

const DATA_DIR = path.join(__dirname, '..', 'data');
const JOBS_FILE = path.join(DATA_DIR, 'jobs.json');
const STUDENTS_FILE = path.join(DATA_DIR, 'students.json');
const APPLICATIONS_FILE = path.join(DATA_DIR, 'applications.json');

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use((req: Request, res: Response, next: NextFunction) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});

app.use(express.json());

const ensureDataFiles = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(JOBS_FILE)) {
    fs.writeFileSync(JOBS_FILE, JSON.stringify([], null, 2), 'utf-8');
  }

  if (!fs.existsSync(STUDENTS_FILE)) {
    fs.writeFileSync(STUDENTS_FILE, JSON.stringify([], null, 2), 'utf-8');
  }

  if (!fs.existsSync(APPLICATIONS_FILE)) {
    fs.writeFileSync(APPLICATIONS_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
};

const readJsonFile = <T>(filePath: string, defaultValue: T): T => {
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  } catch {
    return defaultValue;
  }
};

const writeJsonFile = <T>(filePath: string, data: T): void => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
};

ensureDataFiles();

const jobs = readJsonFile<Job[]>(JOBS_FILE, []);
const students = readJsonFile<Student[]>(STUDENTS_FILE, []);
const applications = readJsonFile<JobApplication[]>(APPLICATIONS_FILE, []);

const persistJobs = () => writeJsonFile(JOBS_FILE, jobs);
const persistStudents = () => writeJsonFile(STUDENTS_FILE, students);
const persistApplications = () => writeJsonFile(APPLICATIONS_FILE, applications);

app.get('/api/jobs', (_req: Request, res: Response) => {
  res.json(jobs);
});

app.get('/api/jobs/:id', (req: Request, res: Response) => {
  const job = jobs.find(item => item.id === Number(req.params.id));

  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  res.json(job);
});

app.post('/api/jobs', (req: Request, res: Response) => {
  const job: Job = {
    id: jobs.length > 0 ? Math.max(...jobs.map(item => item.id)) + 1 : 1,
    title: String(req.body.title || ''),
    company: String(req.body.company || ''),
    location: String(req.body.location || ''),
    mode: String(req.body.mode || 'Remote'),
    cgpa: Number(req.body.cgpa || 0),
    sponsorship: Boolean(req.body.sponsorship),
    skills: Array.isArray(req.body.skills) ? req.body.skills : []
  };

  jobs.push(job);
  persistJobs();
  res.status(201).json(job);
});

app.get('/api/students', (_req: Request, res: Response) => {
  res.json(students);
});

app.post('/api/students', (req: Request, res: Response) => {
  const student: Student = {
    id: students.length > 0 ? Math.max(...students.map(item => item.id)) + 1 : 1,
    fullName: String(req.body.fullName || ''),
    email: String(req.body.email || ''),
    phone: String(req.body.phone || ''),
    college: String(req.body.college || ''),
    branch: String(req.body.branch || ''),
    currentYear: Number(req.body.currentYear || 0),
    cgpa: Number(req.body.cgpa || 0),
    skills: Array.isArray(req.body.skills) ? req.body.skills : [],
    preferredRole: String(req.body.preferredRole || ''),
    preferredLocation: String(req.body.preferredLocation || ''),
    workMode: String(req.body.workMode || ''),
    workAuthorization: String(req.body.workAuthorization || ''),
    resumeName: req.body.resumeName ? String(req.body.resumeName) : undefined,
    resumeSize: req.body.resumeSize ? Number(req.body.resumeSize) : undefined,
    resumeType: req.body.resumeType ? String(req.body.resumeType) : undefined
  };

  students.push(student);
  persistStudents();
  res.status(201).json(student);
});

app.get('/api/applications', (_req: Request, res: Response) => {
  res.json(applications);
});

app.post('/api/applications', (req: Request, res: Response) => {
  const job = jobs.find(item => item.id === Number(req.body.jobId));

  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  const application: JobApplication = {
    id: applications.length > 0 ? Math.max(...applications.map(item => item.id)) + 1 : 1,
    jobId: job.id,
    jobTitle: job.title,
    company: job.company,
    appliedDate: new Date().toLocaleDateString(),
    status: 'Applied'
  };

  applications.push(application);
  persistApplications();
  res.status(201).json(application);
});

const frontendDist = path.join(__dirname, '..', '..', 'dist', 'frontend');

if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));

  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`Backend server listening on http://localhost:${port}`);
});
