/** Domain entity: pure data, no framework or IO imports. */
export type Service = {
  readonly id: string;
  readonly name: string;
  readonly summary: string;
};
