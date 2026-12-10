import { defineObject, FieldType } from 'twenty-sdk/define';

import {
  FEEDBACK_THEME_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
  FEEDBACK_THEME_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  FEEDBACK_THEME_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineObject({
  universalIdentifier: FEEDBACK_THEME_OBJECT_UNIVERSAL_IDENTIFIER,
  nameSingular: 'feedbackTheme',
  namePlural: 'feedbackThemes',
  labelSingular: 'Feedback theme',
  labelPlural: 'Feedback themes',
  description: 'A recurring topic that groups related feedback',
  icon: 'IconTags',
  labelIdentifierFieldMetadataUniversalIdentifier:
    FEEDBACK_THEME_NAME_FIELD_UNIVERSAL_IDENTIFIER,
  fields: [
    {
      universalIdentifier: FEEDBACK_THEME_NAME_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'name',
      label: 'Name',
      icon: 'IconAbc',
    },
    {
      universalIdentifier:
        FEEDBACK_THEME_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
      type: FieldType.TEXT,
      name: 'description',
      label: 'Description',
      icon: 'IconFileText',
    },
  ],
});
