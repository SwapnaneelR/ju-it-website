export { API_BASE, ApiError, request } from "./client";

export type { Notice, PaginationMeta, NoticesApiResponse, ManageTab, AdminNotice } from "./notices";
export { fetchNotices, noticesApi, uploadAttachment } from "./notices";
export type { NoticeInput } from "./notices";

export type { AdminRole, AdminStatus, AdminUser } from "./admins";
export { authApi, adminsApi } from "./admins";

export type {
  EventStatus,
  DepartmentalEvent,
  ExtramuralEvent,
  AnyEvent,
  EventsApiResponse,
} from "./events";
export { fetchDepartmentalEvents, fetchExtramuralEvents, eventsApi } from "./events";

export type {
  Alumni,
  AlumniApiResponse,
  AlumniInput,
  AlumniImportItem,
  AlumniImportMode,
  AlumniImportPayload,
  AlumniImportResult,
} from "./alumni";
export { alumniApi } from "./alumni";

export type { Program, CurriculumEntry, CurriculumInput } from "./curriculum";
export { curriculumApi } from "./curriculum";
export type { VideoLecture, VideoInput } from "./videos";
export { videosApi } from "./videos";

import { authApi, adminsApi } from "./admins";
import { curriculumApi } from "./curriculum";
import { videosApi } from "./videos";
import { eventsApi } from "./events";
import { noticesApi } from "./notices";
import { alumniApi } from "./alumni";
import { contactApi } from "./contact";
import { facultyApi } from "./faculty";
import { teacherProfileApi } from "./teacherProfile";

export type { ContactMessage, ContactApiResponse } from "./contact";
export { contactApi } from "./contact";

export type { Faculty, FacultyCategory, FacultyInput } from "./faculty";
export { facultyApi } from "./faculty";

export type {
  TeacherProfile,
  TeacherProfileStub,
  Publication,
  StudyMaterial,
  Course,
  Award,
  PublicationType,
  PublicationInput,
  StudyMaterialInput,
  CourseInput,
  AwardInput,
} from "./teacherProfile";
export { teacherProfileApi } from "./teacherProfile";

export const api = {
  auth: authApi,
  curriculum: curriculumApi,
  videos: videosApi,
  admins: adminsApi,
  events: eventsApi,
  notices: noticesApi,
  alumni: alumniApi,
  contact: contactApi,
  faculty: facultyApi,
  teacherProfile: teacherProfileApi,
};
