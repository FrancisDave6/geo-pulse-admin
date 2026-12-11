import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
const LiveMonitoringController = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: LiveMonitoringController.url(options),
    method: 'get',
})

LiveMonitoringController.definition = {
    methods: ["get","head"],
    url: '/live-monitoring',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
LiveMonitoringController.url = (options?: RouteQueryOptions) => {
    return LiveMonitoringController.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
LiveMonitoringController.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: LiveMonitoringController.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
LiveMonitoringController.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: LiveMonitoringController.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
    const LiveMonitoringControllerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: LiveMonitoringController.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
        LiveMonitoringControllerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: LiveMonitoringController.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LiveMonitoringController::__invoke
 * @see app/Http/Controllers/LiveMonitoringController.php:13
 * @route '/live-monitoring'
 */
        LiveMonitoringControllerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: LiveMonitoringController.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    LiveMonitoringController.form = LiveMonitoringControllerForm
export default LiveMonitoringController