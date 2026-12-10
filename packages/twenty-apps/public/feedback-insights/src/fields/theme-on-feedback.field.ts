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
  universalIdentifier: THEME_ON_FEEDBACK_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: FEEDBACK_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'theme',
  label: 'Theme',
  icon: 'IconTag',
  isNullable: true,
  relationTargetObjectMetadataUniversalIdentifier:
    FEEDBACK_THEME_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    FEEDBACKS_ON_THEME_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
  },
});
