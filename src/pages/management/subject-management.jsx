import CatalogManagementView from '../../sections/catalog/view/catalog-management-view';
import subjectService from '../../services/subjectService';

export function Component() {
  return <CatalogManagementView label="môn học" nameLabel="Tên môn học" service={subjectService} />;
}
