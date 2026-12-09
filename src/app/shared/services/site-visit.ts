import { HttpClient } from '@angular/common/http'
import { inject } from '@angular/core'

import { environment } from '../../../environments/environment'
import { ApiError } from '../errors/api-error.model'

/**
 * Records this browser's visit to the Daily site (see Unique visitor in GLOSSARY.md).
 * Fire-and-forget: it never delays start-up and never shows an error to the player.
 */
export function recordSiteVisit(): void {
	if (environment.appEdition !== 'main') return
	inject(HttpClient)
		.post('triads/daily/visit', {})
		.subscribe({ error: (error: unknown) => (error instanceof ApiError ? error.markHandled() : undefined) })
}
