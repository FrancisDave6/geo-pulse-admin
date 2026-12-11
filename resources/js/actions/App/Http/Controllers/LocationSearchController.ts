import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
const LocationSearchController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: LocationSearchController.url(options),
    method: 'get',
})

LocationSearchController.definition = {
    methods: ["get","head"],
    url: '/locations/search',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
LocationSearchController.url = (options?: RouteQueryOptions) => {
    return LocationSearchController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
LocationSearchController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: LocationSearchController.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
LocationSearchController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: LocationSearchController.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
    const LocationSearchControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: LocationSearchController.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
        LocationSearchControllerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: LocationSearchController.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
        LocationSearchControllerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: LocationSearchController.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    LocationSearchController.form = LocationSearchControllerForm
export default LocationSearchController