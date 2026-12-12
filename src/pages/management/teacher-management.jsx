import CatalogManagementView from '../../sections/catalog/view/catalog-management-view';
import teacherService from '../../services/teacherService';

export function Component() {
  return <CatalogManagementView label="giảng viên" nameLabel="Họ và tên giảng viên" service={teacherService} />;
}
