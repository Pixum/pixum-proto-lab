// Journey images (src/assets/journey), looked up by file name from the JSON mock data.
const urls = import.meta.glob<string>('../../assets/journey/*.png', { eager: true, query: '?url', import: 'default' })

export const journeyImage = (file: string) => urls[`../../assets/journey/${file}`]
