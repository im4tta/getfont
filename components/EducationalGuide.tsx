'use client'

import { Card } from '@/components/ui/card'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertTriangle, CheckCircle, Info } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function EducationalGuide() {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="licensing" className="w-full">
        <TabsList className="grid w-full max-w-2xl grid-cols-3 bg-white dark:bg-gray-800 backdrop-blur border-2 border-blue-200 dark:border-blue-800 p-1">
          <TabsTrigger value="licensing" className="font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
            Licensing
          </TabsTrigger>
          <TabsTrigger value="types" className="font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
            Font Types
          </TabsTrigger>
          <TabsTrigger value="ethical" className="font-bold data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white">
            Safe Usage
          </TabsTrigger>
        </TabsList>

        <TabsContent value="licensing" className="space-y-4 mt-6">
          <Card className="p-6 shadow-xl bg-white dark:bg-gray-800 backdrop-blur border-2 border-blue-200 dark:border-blue-900">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">Understanding Font Licenses</h3>

            <div className="space-y-4">
              <div className="p-4 bg-green-100 dark:bg-green-950 border-2 border-green-400 dark:border-green-600 rounded-lg shadow-md">
                <div className="flex gap-2 items-start">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-green-900 dark:text-green-100">Open Source / Free Licenses</h4>
                    <p className="text-sm text-green-800 dark:text-green-200 mt-1 font-medium">
                      <strong>Examples:</strong> OFL (Open Font License), MIT, Apache, CC0
                    </p>
                    <p className="text-sm text-green-800 dark:text-green-200 mt-2 font-medium">
                      ✓ Can be downloaded and used freely
                      <br />✓ Can be used commercially
                      <br />✓ Can be modified in many cases
                      <br />✓ Usually require attribution
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-yellow-100 dark:bg-yellow-950 border-2 border-yellow-400 dark:border-yellow-600 rounded-lg shadow-md">
                <div className="flex gap-2 items-start">
                  <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-yellow-900 dark:text-yellow-100">Proprietary / Commercial Licenses</h4>
                    <p className="text-sm text-yellow-800 dark:text-yellow-200 mt-1 font-medium">
                      <strong>Examples:</strong> Adobe Fonts, Monotype, SkyFonts
                    </p>
                    <p className="text-sm text-yellow-800 dark:text-yellow-200 mt-2 font-medium">
                      ✗ Downloading without permission is illegal
                      <br />✗ Requires subscription or purchase
                      <br />✗ Limited use terms
                      <br />✓ Use the official service instead
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-blue-100 dark:bg-blue-950 border-2 border-blue-400 dark:border-blue-600 rounded-lg shadow-md">
                <div className="flex gap-2 items-start">
                  <Info className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-blue-900 dark:text-blue-100">No License Listed</h4>
                    <p className="text-sm text-blue-800 dark:text-blue-200 mt-1 font-medium">
                      If license is unknown or not specified:
                    </p>
                    <p className="text-sm text-blue-800 dark:text-blue-200 mt-2 font-medium">
                      • Assume copyrighted (default legal position)
                      <br />• Contact the font creator for permission
                      <br />• Look for an alternatives from open-source collections
                      <br />• Use Google Fonts or similar free services
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="types" className="space-y-4 mt-6">
          <Card className="p-6 shadow-xl bg-white dark:bg-gray-800 backdrop-blur border-2 border-blue-200 dark:border-blue-900">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">Font File Formats</h3>

            <div className="space-y-4">
              <div className="border-l-4 border-blue-600 pl-4 py-2 bg-blue-50 dark:bg-blue-950/50 rounded-r-lg">
                <h4 className="font-bold text-gray-900 dark:text-gray-100">WOFF / WOFF2</h4>
                <p className="text-sm text-gray-800 dark:text-gray-300 mt-1 font-bold">
                  Web Open Font Format - optimized for web use. WOFF2 is smaller and newer.
                </p>
                <p className="text-sm text-gray-900 dark:text-gray-100 mt-2 font-bold">✓ Best for web | ✓ Compressed | ✓ Modern</p>
              </div>

              <div className="border-l-4 border-cyan-600 pl-4 py-2 bg-cyan-50 dark:bg-cyan-950/50 rounded-r-lg">
                <h4 className="font-bold text-gray-900 dark:text-gray-100">TTF / OTF</h4>
                <p className="text-sm text-gray-800 dark:text-gray-300 mt-1 font-bold">
                  TrueType and OpenType formats. Universal support on desktop and web.
                </p>
                <p className="text-sm text-gray-900 dark:text-gray-100 mt-2 font-bold">✓ Desktop use | ✓ Universal | ~ Larger files</p>
              </div>

              <div className="border-l-4 border-sky-600 pl-4 py-2 bg-sky-50 dark:bg-sky-950/50 rounded-r-lg">
                <h4 className="font-bold text-gray-900 dark:text-gray-100">SVG</h4>
                <p className="text-sm text-gray-800 dark:text-gray-300 mt-1 font-bold">
                  Vector-based font format. Good for web graphics and animation.
                </p>
                <p className="text-sm text-gray-900 dark:text-gray-100 mt-2 font-bold">✓ Scalable | ~ Limited browser support</p>
              </div>

              <div className="border-l-4 border-indigo-600 pl-4 py-2 bg-indigo-50 dark:bg-indigo-950/50 rounded-r-lg">
                <h4 className="font-bold text-gray-900 dark:text-gray-100">EOT</h4>
                <p className="text-sm text-gray-800 dark:text-gray-300 mt-1 font-bold">
                  Embedded OpenType. Legacy format, mainly for older IE browsers.
                </p>
                <p className="text-sm text-gray-900 dark:text-gray-100 mt-2 font-bold">~ Legacy | ✓ IE compatibility</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="ethical" className="space-y-4 mt-6">
          <Card className="p-6 shadow-xl bg-white dark:bg-gray-800 backdrop-blur border-2 border-blue-200 dark:border-blue-900">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">Ethical & Legal Guidelines</h3>

            <div className="space-y-4">
              <Alert className="bg-green-100 dark:bg-green-950/50 border-2 border-green-400 dark:border-green-600 shadow-md">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                <AlertTitle className="text-green-900 dark:text-green-100 font-bold">DO:</AlertTitle>
                <AlertDescription className="text-green-800 dark:text-green-200 space-y-1 mt-2 font-semibold">
                  <p>✓ Respect copyright and licensing terms</p>
                  <p>✓ Use open-source fonts from legitimate sources</p>
                  <p>✓ Provide attribution when required by license</p>
                  <p>✓ Subscribe to professional font services for commercial use</p>
                  <p>✓ Contact creators if unsure about usage rights</p>
                  <p>✓ Use this tool for educational and research purposes only</p>
                </AlertDescription>
              </Alert>

              <Alert className="bg-red-100 dark:bg-red-950/50 border-2 border-red-400 dark:border-red-600 shadow-md">
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                <AlertTitle className="text-red-900 dark:text-red-100 font-bold">DON'T:</AlertTitle>
                <AlertDescription className="text-red-800 dark:text-red-200 space-y-1 mt-2 font-semibold">
                  <p>✗ Download fonts from subscription services without paying</p>
                  <p>✗ Distribute or redistribute copyrighted fonts</p>
                  <p>✗ Use commercial fonts in commercial projects without license</p>
                  <p>✗ Claim ownership of fonts you didn't create</p>
                  <p>✗ Remove copyright notices or licensing information</p>
                  <p>✗ Use for malicious purposes (spoofing, phishing)</p>
                </AlertDescription>
              </Alert>

              <Card className="p-4 bg-blue-100 dark:bg-blue-950/50 border-2 border-blue-400 dark:border-blue-600 shadow-md">
                <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-2">Free & Safe Alternatives</h4>
                <ul className="text-sm text-gray-900 dark:text-gray-200 space-y-1 list-disc list-inside font-bold">
                  <li>
                    <strong>Google Fonts:</strong> 1000+ free, open-source fonts
                  </li>
                  <li>
                    <strong>Font Awesome:</strong> Icon fonts and commercial fonts
                  </li>
                  <li>
                    <strong>DaFont:</strong> Freeware and shareware fonts
                  </li>
                  <li>
                    <strong>OpenFontLibrary:</strong> Community-driven font repository
                  </li>
                  <li>
                    <strong>Adobe Fonts:</strong> Subscription-based professional collection
                  </li>
                </ul>
              </Card>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Terms & Responsibility */}
      <Alert className="bg-amber-100 dark:bg-amber-950/50 border-2 border-amber-400 dark:border-amber-600 shadow-lg">
        <Info className="h-5 w-5 text-amber-600 dark:text-amber-400" />
        <AlertTitle className="text-amber-900 dark:text-amber-100 font-bold">User Responsibility</AlertTitle>
        <AlertDescription className="text-amber-800 dark:text-amber-200 text-sm mt-2 font-semibold">
          By using this tool, you agree that you are solely responsible for ensuring compliance with
          all applicable laws, regulations, and licensing terms. The developers are not responsible
          for misuse, copyright infringement, or any damages resulting from improper font usage. This
          tool is provided for educational purposes only.
        </AlertDescription>
      </Alert>
    </div>
  )
}
