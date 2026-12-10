import {
  defineField,
  FieldType,
  RelationType,
  OnDeleteAction,
} from 'twenty-sdk/define';

import {
  FEEDBACKS_ON_THEME_FIELD_UNIVERSAL_IDENTIFIER,
  FEEDBACK_OBJECT_UNIVERSAL_IDENTIFIER,
  FEEDBACK_THEME_OBJECT_UNIVERSAL_IDENTIFIER,
  THEME_ON_FEEDBACK_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: FEEDBACKS_ON_THEME_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: FEEDBACK_THEME_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'feedbacks',
  label: 'Feedback',
  icon: 'IconMessageCircle',
  isNullable: true,
  relationTargetObjectMetadataUniversalIdentifier:
    FEEDBACK_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    THEME_ON_FEEDBACK_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
    onDelete: OnDeleteAction.SET_NULL,
  },
});
