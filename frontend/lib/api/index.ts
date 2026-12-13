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

import { authApi, adminsApi } from "./admins";
import { eventsApi } from "./events";
import { noticesApi } from "./notices";

export const api = {
  auth: authApi,
  admins: adminsApi,
  events: eventsApi,
  notices: noticesApi,
};
