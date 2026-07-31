import { Router } from 'express';
import adminRouter from './modules/admin.routes';
import employerRouter from './modules/employer.routes';
import jobSeekerRouter from './modules/jobseeker.routes';

export const router = Router();

router.use('/admin', adminRouter);
router.use('/employer', employerRouter);
router.use('/jobseeker', jobSeekerRouter);
