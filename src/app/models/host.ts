export interface HostViewpoint {
  readonly topic: string;
  readonly view: string;
}

export interface Host {
  readonly name: string;
  readonly monogram: string;
  readonly stance: string;
  readonly bio: string;
  readonly viewpoints: readonly HostViewpoint[];
}
