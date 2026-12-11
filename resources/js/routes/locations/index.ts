import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
export const search = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
})

search.definition = {
    methods: ["get","head"],
    url: '/locations/search',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
search.url = (options?: RouteQueryOptions) => {
    return search.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
search.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
search.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: search.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
    const searchForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: search.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
        searchForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: search.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LocationSearchController::__invoke
 * @see app/Http/Controllers/LocationSearchController.php:12
 * @route '/locations/search'
 */
        searchForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: search.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    search.form = searchForm
const locations = {
    search: Object.assign(search, search),
}

export default locations