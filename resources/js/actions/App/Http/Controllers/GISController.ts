import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
const GISController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: GISController.url(options),
    method: 'get',
})

GISController.definition = {
    methods: ["get","head"],
    url: '/gis-map-view',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
GISController.url = (options?: RouteQueryOptions) => {
    return GISController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
GISController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: GISController.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
GISController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: GISController.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
    const GISControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: GISController.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
        GISControllerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: GISController.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\GISController::__invoke
 * @see app/Http/Controllers/GISController.php:19
 * @route '/gis-map-view'
 */
        GISControllerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: GISController.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    GISController.form = GISControllerForm
export default GISController