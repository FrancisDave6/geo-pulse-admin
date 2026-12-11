import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
export const context = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: context.url(options),
    method: 'get',
})

context.definition = {
    methods: ["get","head"],
    url: '/api/v1/farmer/context',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
context.url = (options?: RouteQueryOptions) => {
    return context.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
context.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: context.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
context.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: context.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
    const contextForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: context.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
        contextForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: context.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\FarmerContextController::__invoke
 * @see app/Http/Controllers/Api/FarmerContextController.php:12
 * @route '/api/v1/farmer/context'
 */
        contextForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: context.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    context.form = contextForm
const farmer = {
    context: Object.assign(context, context),
}

export default farmer