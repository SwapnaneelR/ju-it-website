import { Router, type Request, type Response } from "express";
import {
  authenticate,
  requireSuperAdmin,
  requireTeacherOrSuperAdmin,
  getAuthPayload,
} from "../middleware/auth.middleware";
import { validateBody, validateObjectId } from "../middleware/validate.middleware";
import {
  createProfileSchema,
  updateProfileSchema,
  publicationSchema,
  studyMaterialSchema,
  courseSchema,
  awardSchema,
} from "../validators/teacherProfile.validator";
import * as svc from "../services/teacherProfile.service";
import logger from "../utils/logger";

const router = Router();

// --- Public ---

router.get("/", async (_req: Request, res: Response) => {
  const data = await svc.listProfiles();
  res.json({ success: true, data });
});

// Must be before /:facultyId so "me" is not consumed as a param
router.get("/me", authenticate, requireTeacherOrSuperAdmin, async (req: Request, res: Response) => {
  const { id } = getAuthPayload(req);
  const data = await svc.getMyProfile(id);
  res.json({ success: true, data });
});

router.get("/:facultyId", async (req: Request<{ facultyId: string }>, res: Response) => {
  const data = await svc.getProfileByFacultyId(req.params.facultyId);
  if (!data) {
    res.status(404).json({ success: false, error: "No teacher profile for this faculty member" });
    return;
  }
  res.json({ success: true, data });
});

// --- Super admin: create / delete ---

router.post(
  "/",
  authenticate,
  requireSuperAdmin,
  validateBody(createProfileSchema),
  async (req: Request, res: Response) => {
    const data = await svc.createProfile(req.body as ReturnType<typeof createProfileSchema.parse>);
    logger.info("TeacherProfile created", { id: (data as { id: string }).id });
    res.status(201).json({ success: true, data });
  },
);

router.delete(
  "/:id",
  authenticate,
  requireSuperAdmin,
  validateObjectId("id"),
  async (req: Request<{ id: string }>, res: Response) => {
    await svc.deleteProfile(req.params.id);
    logger.info("TeacherProfile deleted", { id: req.params.id });
    res.json({ success: true, message: "Teacher profile deleted." });
  },
);

// --- Teacher: update bio + research_interests ---

router.put(
  "/me",
  authenticate,
  requireTeacherOrSuperAdmin,
  validateBody(updateProfileSchema),
  async (req: Request, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.updateMyProfile(id, req.body as ReturnType<typeof updateProfileSchema.parse>);
    res.json({ success: true, data });
  },
);

// --- Publications ---

router.post(
  "/me/publications",
  authenticate,
  requireTeacherOrSuperAdmin,
  validateBody(publicationSchema),
  async (req: Request, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.addPublication(id, req.body as ReturnType<typeof publicationSchema.parse>);
    res.status(201).json({ success: true, data });
  },
);

router.put(
  "/me/publications/:itemId",
  authenticate,
  requireTeacherOrSuperAdmin,
  validateBody(publicationSchema),
  async (req: Request<{ itemId: string }>, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.updatePublication(id, req.params.itemId, req.body as ReturnType<typeof publicationSchema.parse>);
    res.json({ success: true, data });
  },
);

router.delete(
  "/me/publications/:itemId",
  authenticate,
  requireTeacherOrSuperAdmin,
  async (req: Request<{ itemId: string }>, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.deletePublication(id, req.params.itemId);
    res.json({ success: true, data });
  },
);

// --- Study Materials ---

router.post(
  "/me/study-materials",
  authenticate,
  requireTeacherOrSuperAdmin,
  validateBody(studyMaterialSchema),
  async (req: Request, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.addStudyMaterial(id, req.body as ReturnType<typeof studyMaterialSchema.parse>);
    res.status(201).json({ success: true, data });
  },
);

router.put(
  "/me/study-materials/:itemId",
  authenticate,
  requireTeacherOrSuperAdmin,
  validateBody(studyMaterialSchema),
  async (req: Request<{ itemId: string }>, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.updateStudyMaterial(id, req.params.itemId, req.body as ReturnType<typeof studyMaterialSchema.parse>);
    res.json({ success: true, data });
  },
);

router.delete(
  "/me/study-materials/:itemId",
  authenticate,
  requireTeacherOrSuperAdmin,
  async (req: Request<{ itemId: string }>, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.deleteStudyMaterial(id, req.params.itemId);
    res.json({ success: true, data });
  },
);

// --- Courses ---

router.post(
  "/me/courses",
  authenticate,
  requireTeacherOrSuperAdmin,
  validateBody(courseSchema),
  async (req: Request, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.addCourse(id, req.body as ReturnType<typeof courseSchema.parse>);
    res.status(201).json({ success: true, data });
  },
);

router.put(
  "/me/courses/:itemId",
  authenticate,
  requireTeacherOrSuperAdmin,
  validateBody(courseSchema),
  async (req: Request<{ itemId: string }>, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.updateCourse(id, req.params.itemId, req.body as ReturnType<typeof courseSchema.parse>);
    res.json({ success: true, data });
  },
);

router.delete(
  "/me/courses/:itemId",
  authenticate,
  requireTeacherOrSuperAdmin,
  async (req: Request<{ itemId: string }>, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.deleteCourse(id, req.params.itemId);
    res.json({ success: true, data });
  },
);

// --- Awards ---

router.post(
  "/me/awards",
  authenticate,
  requireTeacherOrSuperAdmin,
  validateBody(awardSchema),
  async (req: Request, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.addAward(id, req.body as ReturnType<typeof awardSchema.parse>);
    res.status(201).json({ success: true, data });
  },
);

router.put(
  "/me/awards/:itemId",
  authenticate,
  requireTeacherOrSuperAdmin,
  validateBody(awardSchema),
  async (req: Request<{ itemId: string }>, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.updateAward(id, req.params.itemId, req.body as ReturnType<typeof awardSchema.parse>);
    res.json({ success: true, data });
  },
);

router.delete(
  "/me/awards/:itemId",
  authenticate,
  requireTeacherOrSuperAdmin,
  async (req: Request<{ itemId: string }>, res: Response) => {
    const { id } = getAuthPayload(req);
    const data = await svc.deleteAward(id, req.params.itemId);
    res.json({ success: true, data });
  },
);

export default router;
