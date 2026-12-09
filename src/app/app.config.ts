import { provideHttpClient, withInterceptors } from '@angular/common/http'
import { ApplicationConfig, provideAppInitializer, provideZoneChangeDetection } from '@angular/core'
import { provideAnimations } from '@angular/platform-browser/animations'
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'
import { provideRouter } from '@angular/router'
import { provideIonicAngular } from '@ionic/angular/standalone'
import { provideLottieOptions } from 'ngx-lottie'

import { routes } from './app.routes'
import { anonymousIdInterceptor } from './shared/interceptors/anonymous-id.interceptor'
import { baseUrlInterceptor } from './shared/interceptors/base-url.interceptor'
import { httpErrorsInterceptor } from './shared/interceptors/http-errors.interceptor'
import { recordSiteVisit } from './shared/services/site-visit'

export const appConfig: ApplicationConfig = {
	providers: [
		provideIonicAngular({
			mode: 'ios',
		}),
		provideAnimations(),
		provideAnimationsAsync(),
		provideZoneChangeDetection({ eventCoalescing: true }),
		provideRouter(routes),
		provideHttpClient(withInterceptors([baseUrlInterceptor, anonymousIdInterceptor, httpErrorsInterceptor])),
		provideAppInitializer(recordSiteVisit),
		provideLottieOptions({
			player: () => import('lottie-web'),
		}),
		// provideCacheableAnimationLoader()
	],
}
