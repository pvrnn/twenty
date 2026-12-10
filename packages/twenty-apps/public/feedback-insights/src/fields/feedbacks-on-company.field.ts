import {
  defineField,
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'twenty-sdk/define';

import {
  FEEDBACK_OBJECT_UNIVERSAL_IDENTIFIER,
  FEEDBACKS_ON_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  COMPANY_ON_FEEDBACK_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: FEEDBACKS_ON_COMPANY_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.RELATION,
  name: 'feedbacks',
  label: 'Feedback',
  icon: 'IconMessageCircle',
  relationTargetObjectMetadataUniversalIdentifier:
    FEEDBACK_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    COMPANY_ON_FEEDBACK_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
