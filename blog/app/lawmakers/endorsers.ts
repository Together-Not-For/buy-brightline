// Organizations that have signed the organizational pledge.
// Add one line per organization. `logo` is a path under /public (e.g. '/endorsers/walkable-volusia.png');
// leave it out and the name shows as text instead.
export type Endorser = {
  name: string
  url?: string
  logo?: string
}

export const endorsers: Endorser[] = [
  { name: 'Representative Samuel Vilchez-Santiago', url: "https://www.flhouse.gov/Sections/Representatives/details.aspx?MemberId=5109", logo:"https://www.flhouse.gov/FileStores/Web/Imaging/Member/5109.jpg" },
]