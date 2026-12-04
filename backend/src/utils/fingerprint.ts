import { createHash } from 'node:crypto';

export function createSubmissionFingerprint(input: {
  name: string;
  email: string;
  projectType: string;
  description: string;
}) {
  return createHash('sha256')
    .update(JSON.stringify({
      name: input.name.toLowerCase(),
      email: input.email.toLowerCase(),
      projectType: input.projectType.toLowerCase(),
      description: input.description.toLowerCase(),
    }))
    .digest('hex');
}
